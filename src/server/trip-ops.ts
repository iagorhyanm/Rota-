import "server-only";
import { execute, query, queryOne, transaction } from "./db";
import { biggestFuelGap, drivingRoute, geocode } from "./geo";
import { newId } from "./ids";
import type { TripKind } from "@/lib/types";

// Operações internas (sem checagem de acesso): só chame depois de assertTripAccess.

/** Recalcula coordenadas, tempo de estrada e o maior trecho sem posto. */
export async function computeDayRoute(tripId: string, number: number) {
  const day = await queryOne<{ id: string; origin: string; destination: string; origin_lat: number | null; origin_lng: number | null; dest_lat: number | null; dest_lng: number | null }>(
    `SELECT id, origin, destination, origin_lat, origin_lng, dest_lat, dest_lng FROM days WHERE trip_id = ? AND number = ?`,
    [tripId, number],
  );
  if (!day) return;
  const a = day.origin_lat != null ? { lat: day.origin_lat, lng: day.origin_lng! } : await geocode(day.origin);
  const b = day.dest_lat != null ? { lat: day.dest_lat, lng: day.dest_lng! } : await geocode(day.destination);
  let minutes: number | null = null, km: number | null = null, geo: string | null = null;
  const trip = await queryOne<{ kind: TripKind }>(`SELECT kind FROM trips WHERE id = ?`, [tripId]);
  if (a && b && trip?.kind === "road_trip") {
    const r = await drivingRoute(a, b);
    // trecho de avião ou sem estrada: marca como "sem rota" para não recalcular sempre
    if (!r || r.km >= 1500) geo = "{}";
    if (r && r.km < 1500) {
      minutes = r.minutes;
      km = r.km;
      geo = JSON.stringify(r.geometry);
      const gap = await biggestFuelGap(r);
      await execute(`DELETE FROM pois WHERE trip_id = ? AND day_number = ? AND source = 'osm'`, [tripId, number]);
      if (gap && gap.km >= 60) {
        await execute(
          `INSERT INTO pois (id, trip_id, day_number, type, name, note, lat, lng, source) VALUES (?,?,?, 'fuel', ?, ?, ?, ?, 'osm')`,
          [newId(), tripId, number, `Último posto por ${gap.km} km`,
           gap.lastStation ? `Abasteça em ${gap.lastStation.name}` : "Saia de tanque cheio",
           gap.lastStation?.lat ?? null, gap.lastStation?.lng ?? null],
        );
      }
    }
  }
  await execute(
    `UPDATE days SET origin_lat=?, origin_lng=?, dest_lat=?, dest_lng=?, drive_minutes=COALESCE(?, drive_minutes), drive_km=COALESCE(?, drive_km), route_geojson=COALESCE(?, route_geojson) WHERE id=?`,
    [a?.lat ?? null, a?.lng ?? null, b?.lat ?? null, b?.lng ?? null, minutes, km, geo, day.id],
  );
}

/** Troca o conteúdo de dois dias (mantém as datas). Usado pela Rota IA ao aplicar. */
export async function swapDays(tripId: string, a: number, b: number) {
  const cols = "origin, origin_lat, origin_lng, destination, dest_lat, dest_lng, drive_minutes, drive_km, route_geojson, plan, reminder";
  const rows = await query<Record<string, unknown>>(`SELECT number, ${cols} FROM days WHERE trip_id = ? AND number IN (?, ?)`, [tripId, a, b]);
  if (rows.length !== 2) throw new Error("Dias não encontrados.");
  const [ra, rb] = rows[0].number === a ? rows : [rows[1], rows[0]];
  const set = cols.split(", ").map((c) => `${c} = ?`).join(", ");
  const vals = (r: Record<string, unknown>) => cols.split(", ").map((c) => r[c]);
  await transaction(async (conn) => {
    await execute(`UPDATE days SET ${set} WHERE trip_id = ? AND number = ?`, [...vals(rb), tripId, a], conn);
    await execute(`UPDATE days SET ${set} WHERE trip_id = ? AND number = ?`, [...vals(ra), tripId, b], conn);
    await execute(`UPDATE pois SET day_number = IF(day_number = ?, ?, ?) WHERE trip_id = ? AND day_number IN (?, ?)`, [a, b, a, tripId, a, b], conn);
    await execute(`UPDATE bookings SET day_number = IF(day_number = ?, ?, ?) WHERE trip_id = ? AND day_number IN (?, ?) AND type IN ('camping','lodging','ticket')`, [a, b, a, tripId, a, b], conn);
  });
}


/** Aplica uma ação proposta pela Rota IA (chamado só depois de checar acesso). */
export async function applyAction(action: import("@/lib/types").AiAction) {
  switch (action.kind) {
    case "swap_days":
      await swapDays(action.trip_id, action.days[0], action.days[1]);
      return;
    case "update_day": {
      const c = action.changes;
      const prev = await queryOne<{ origin: string; destination: string }>(`SELECT origin, destination FROM days WHERE trip_id=? AND number=?`, [action.trip_id, action.day_number]);
      if (!prev) throw new Error("Dia não encontrado.");
      const moved = (c.origin && c.origin !== prev.origin) || (c.destination && c.destination !== prev.destination);
      await execute(
        `UPDATE days SET origin = COALESCE(?, origin), destination = COALESCE(?, destination), plan = COALESCE(?, plan),
           drive_limit_minutes = COALESCE(?, drive_limit_minutes)
           ${moved ? ", origin_lat=NULL, origin_lng=NULL, dest_lat=NULL, dest_lng=NULL, drive_minutes=NULL, drive_km=NULL, route_geojson=NULL" : ""}
         WHERE trip_id = ? AND number = ?`,
        [c.origin ?? null, c.destination ?? null, c.plan ?? null, c.drive_limit_hours ? Math.round(c.drive_limit_hours * 60) : null, action.trip_id, action.day_number],
      );
      if (moved) await computeDayRoute(action.trip_id, action.day_number);
      return;
    }
    case "plan_days": {
      // Vários dias de uma vez. As rotas novas são calculadas depois, pela tela do roteiro (RouteComputer).
      await transaction(async (conn) => {
        for (const d of action.days) {
          const prev = await queryOne<{ origin: string; destination: string }>(
            `SELECT origin, destination FROM days WHERE trip_id=? AND number=?`, [action.trip_id, d.day_number], conn);
          if (!prev) continue;
          const moved = (d.origin && d.origin !== prev.origin) || (d.destination && d.destination !== prev.destination);
          await execute(
            `UPDATE days SET origin = COALESCE(?, origin), destination = COALESCE(?, destination), plan = COALESCE(?, plan)
               ${moved ? ", origin_lat=NULL, origin_lng=NULL, dest_lat=NULL, dest_lng=NULL, drive_minutes=NULL, drive_km=NULL, route_geojson=NULL" : ""}
             WHERE trip_id = ? AND number = ?`,
            [d.origin ?? null, d.destination ?? null, d.plan ?? null, action.trip_id, d.day_number],
            conn,
          );
        }
      });
      return;
    }
    case "add_booking":
      await execute(`INSERT INTO bookings (id, trip_id, day_number, type, title, note, status) VALUES (?,?,?,?,?,?, 'to_book')`,
        [newId(), action.trip_id, action.booking.day_number ?? null, action.booking.type, action.booking.title, action.booking.note ?? null]);
      return;
    case "add_checklist":
      for (const t of action.items) await execute(`INSERT INTO checklist_items (id, trip_id, text) VALUES (?,?,?)`, [newId(), action.trip_id, t]);
      return;
  }
}
