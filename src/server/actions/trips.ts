"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "../auth";
import { execute, queryOne, transaction } from "../db";
import { geocode } from "../geo";
import { computeDayRoute } from "../trip-ops";
import { importEmail } from "../inbox";
import { aiErrorMessage, hasAi } from "../claude";
import { planTrip } from "../ai-trip";
import { newId, token } from "../ids";
import { assertTripAccess } from "../repo";
import type { BookingStatus, BookingType, Currency, TripKind } from "@/lib/types";
import type { FormState } from "./auth";

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const opt = (f: FormData, k: string, max = 200) => str(f, k, max) || null;
/** "1.500,50" ou "1500.5" → centavos */
function money(f: FormData, k: string) {
  const raw = str(f, k, 30).replace(/[^\d,.-]/g, "");
  if (!raw) return 0;
  const norm = raw.includes(",") ? raw.replace(/\./g, "").replace(",", ".") : raw;
  const n = Number(norm);
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// ---------- viagem ----------

export async function createTrip(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const title = str(f, "title", 120);
  const destination = str(f, "destination", 120);
  const origin = str(f, "origin", 120) || "Casa";
  const start = str(f, "start_date", 10);
  const end = str(f, "end_date", 10) || start;
  const kind = (["flight", "road_trip", "day_trip"].includes(str(f, "kind")) ? str(f, "kind") : "flight") as TripKind;
  const currency = (["BRL", "USD", "EUR"].includes(str(f, "currency")) ? str(f, "currency") : "BRL") as Currency;
  if (!title || !destination) return { error: "Dê um nome e um destino para a viagem." };
  if (!isDate(start) || !isDate(end) || end < start) return { error: "Confira as datas." };
  const nDays = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  if (nDays > 60) return { error: "Viagens de até 60 dias." };

  const id = newId();
  const [from, to] = await Promise.all([geocode(origin), geocode(destination)]);
  await transaction(async (conn) => {
    await execute(
      `INSERT INTO trips (id, owner_id, title, card_title, destination, subtitle, event, summary, kind, start_date, end_date,
         estimated_cost, currency, saved, monthly_saving, inbox_token) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [id, user.id, title, opt(f, "card_title", 60), destination, opt(f, "subtitle", 120), opt(f, "event", 120), opt(f, "summary", 160),
       kind, start, end, money(f, "estimated_cost"), currency, money(f, "saved"), money(f, "monthly_saving"), token(9)],
      conn,
    );
    await execute(`INSERT INTO trip_members (id, trip_id, user_id, nickname, role) VALUES (?,?,?,?, 'organizer')`,
      [newId(), id, user.id, user.name.split(" ")[0]], conn);
    // Um dia por data: ida no primeiro, volta no último, destino no meio.
    for (let i = 0; i < nDays; i++) {
      const first = i === 0, last = i === nDays - 1 && nDays > 1;
      const o = first ? origin : destination, d = last ? origin : destination;
      const oc = first ? from : to, dc = last ? from : to;
      await execute(
        `INSERT INTO days (id, trip_id, number, date, origin, origin_lat, origin_lng, destination, dest_lat, dest_lng, drive_limit_minutes)
         VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
        [newId(), id, i + 1, addDays(start, i), o, oc?.lat ?? null, oc?.lng ?? null, d, dc?.lat ?? null, dc?.lng ?? null,
         kind === "road_trip" && !first && !last ? 300 : null],
        conn,
      );
    }
    if (from || to) {
      await execute(`INSERT INTO places (id, user_id, name, note, status, lat, lng, trip_id, country, country_code) VALUES (?,?,?,?, 'planned', ?,?,?,?,?)`,
        [newId(), user.id, destination, title, to?.lat ?? null, to?.lng ?? null, id, to?.country ?? null, to?.country_code ?? null], conn);
    }
  });
  redirect(kind === "road_trip" ? `/viagem/${id}/roteiro` : `/viagem/${id}`);
}

export async function updateTrip(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId, { organizer: true });
  const title = str(f, "title", 120);
  const destination = str(f, "destination", 120);
  if (!title || !destination) return { error: "Nome e destino são obrigatórios." };
  const currency = (["BRL", "USD", "EUR"].includes(str(f, "currency")) ? str(f, "currency") : "BRL") as Currency;
  await execute(
    `UPDATE trips SET title=?, card_title=?, destination=?, destination_region=?, subtitle=?, event=?, summary=?, header_note=?,
       group_label=?, date_label=?, currency=?, estimated_cost=?, album_url=? WHERE id=?`,
    [title, opt(f, "card_title", 60), destination, opt(f, "destination_region", 40), opt(f, "subtitle", 120), opt(f, "event", 120),
     opt(f, "summary", 160), opt(f, "header_note", 160), opt(f, "group_label", 60), opt(f, "date_label", 40), currency,
     money(f, "estimated_cost"), opt(f, "album_url", 255), tripId],
  );
  refresh();
  return { ok: "Viagem salva." };
}

export async function deleteTrip(tripId: string) {
  const { user } = await assertTripAccess(tripId, { organizer: true });
  await execute(`DELETE FROM trips WHERE id = ? AND owner_id = ?`, [tripId, user.id]);
  redirect("/");
}

export async function updateSavings(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const pct = Number(str(f, "fx_alert_pct", 6).replace(",", ".")) || 2;
  await execute(`UPDATE trips SET estimated_cost=?, saved=?, monthly_saving=?, fx_alert_pct=? WHERE id=?`,
    [money(f, "estimated_cost"), money(f, "saved"), money(f, "monthly_saving"), Math.min(50, Math.max(0.5, pct)), tripId]);
  refresh();
  return { ok: "Plano atualizado." };
}

export async function addToSaved(tripId: string, cents: number) {
  await assertTripAccess(tripId);
  if (!Number.isFinite(cents) || cents === 0) return;
  await execute(`UPDATE trips SET saved = GREATEST(0, saved + ?) WHERE id = ?`, [Math.round(cents), tripId]);
  refresh();
}

// ---------- dias ----------

export async function updateDay(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  const number = Number(str(f, "number", 4));
  await assertTripAccess(tripId);
  const origin = str(f, "origin", 120), destination = str(f, "destination", 120);
  if (!origin || !destination) return { error: "Diga de onde sai e aonde chega." };
  const prev = await queryOne<{ origin: string; destination: string }>(`SELECT origin, destination FROM days WHERE trip_id=? AND number=?`, [tripId, number]);
  if (!prev) return { error: "Dia não encontrado." };
  const limitH = Number(str(f, "drive_limit_hours", 5).replace(",", "."));
  const moved = prev.origin !== origin || prev.destination !== destination;
  await execute(
    `UPDATE days SET origin=?, destination=?, plan=?, reminder=?, drive_limit_minutes=?
       ${moved ? ", origin_lat=NULL, origin_lng=NULL, dest_lat=NULL, dest_lng=NULL, drive_minutes=NULL, drive_km=NULL, route_geojson=NULL" : ""}
     WHERE trip_id=? AND number=?`,
    [origin, destination, opt(f, "plan", 2000), opt(f, "reminder", 200), limitH > 0 ? Math.round(limitH * 60) : null, tripId, number],
  );
  if (moved || f.get("recompute")) await computeDayRoute(tripId, number);
  refresh();
  return { ok: "Dia salvo." };
}

export async function addPoi(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const name = str(f, "name", 160);
  const type = str(f, "type");
  if (!name || !["fuel", "camping", "water", "attraction"].includes(type)) return { error: "Diga o nome e o tipo." };
  const g = await geocode(name);
  await execute(`INSERT INTO pois (id, trip_id, day_number, type, name, note, lat, lng) VALUES (?,?,?,?,?,?,?,?)`,
    [newId(), tripId, Number(str(f, "day_number", 4)), type, name, opt(f, "note", 255), g?.lat ?? null, g?.lng ?? null]);
  refresh();
  return { ok: "Ponto adicionado." };
}

export async function deletePoi(tripId: string, poiId: string) {
  await assertTripAccess(tripId);
  await execute(`DELETE FROM pois WHERE id = ? AND trip_id = ?`, [poiId, tripId]);
  refresh();
}

// ---------- reservas ----------

const BOOKING_TYPES: BookingType[] = ["flight", "vehicle", "lodging", "camping", "ticket", "other"];

export async function addBooking(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const title = str(f, "title", 160);
  if (!title) return { error: "Diga o que é a reserva." };
  const type = (BOOKING_TYPES.includes(str(f, "type") as BookingType) ? str(f, "type") : "other") as BookingType;
  const status = (["confirmed", "to_book"].includes(str(f, "status")) ? str(f, "status") : "to_book") as BookingStatus;
  const day = Number(str(f, "day_number", 4)) || null;
  await execute(`INSERT INTO bookings (id, trip_id, day_number, type, title, note, code, status) VALUES (?,?,?,?,?,?,?,?)`,
    [newId(), tripId, day, type, title, opt(f, "note", 255), opt(f, "code", 80), status]);
  refresh();
  return { ok: "Reserva adicionada." };
}

export async function setBookingStatus(tripId: string, bookingId: string, status: BookingStatus) {
  await assertTripAccess(tripId);
  await execute(`UPDATE bookings SET status = ? WHERE id = ? AND trip_id = ?`, [status, bookingId, tripId]);
  refresh();
}

export async function deleteBooking(tripId: string, bookingId: string) {
  await assertTripAccess(tripId);
  await execute(`DELETE FROM bookings WHERE id = ? AND trip_id = ?`, [bookingId, tripId]);
  refresh();
}

// ---------- checklist ----------

export async function addChecklistItem(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const text = str(f, "text", 200);
  if (!text) return undefined;
  await execute(`INSERT INTO checklist_items (id, trip_id, text) VALUES (?,?,?)`, [newId(), tripId, text]);
  refresh();
  return { ok: "" };
}

export async function toggleChecklistItem(tripId: string, id: string, done: boolean) {
  await assertTripAccess(tripId);
  await execute(`UPDATE checklist_items SET done = ? WHERE id = ? AND trip_id = ?`, [done ? 1 : 0, id, tripId]);
  refresh();
}

export async function deleteChecklistItem(tripId: string, id: string) {
  await assertTripAccess(tripId);
  await execute(`DELETE FROM checklist_items WHERE id = ? AND trip_id = ?`, [id, tripId]);
  refresh();
}

// ---------- caixa de reservas ----------

export async function pasteEmail(_: FormState, f: FormData): Promise<FormState> {
  const tripId = str(f, "trip_id", 36);
  await assertTripAccess(tripId);
  const text = String(f.get("email") ?? "").trim();
  if (text.length < 20) return { error: "Cole o texto do e-mail de confirmação." };
  try {
    const created = await importEmail(tripId, text);
    refresh();
    return created.length
      ? { ok: `${created.length === 1 ? "1 reserva lida" : `${created.length} reservas lidas`}: ${created.join(", ")}.` }
      : { error: "Não achei nenhuma reserva nesse e-mail." };
  } catch (e) {
    return { error: aiErrorMessage(e) === "Algo deu errado ao falar com a IA." && e instanceof Error ? e.message : aiErrorMessage(e) };
  }
}

/** Calcula as rotas que faltam (até 2 por chamada, para não estourar o tempo). */
export async function computeMissingRoutes(tripId: string) {
  await assertTripAccess(tripId);
  const missing = await queryOne<{ n: number }>(`SELECT COUNT(*) AS n FROM days WHERE trip_id = ? AND route_geojson IS NULL AND origin <> destination`, [tripId]);
  const rows = await (await import("../db")).query<{ number: number }>(
    `SELECT number FROM days WHERE trip_id = ? AND route_geojson IS NULL AND origin <> destination ORDER BY number LIMIT 2`,
    [tripId],
  );
  for (const r of rows) await computeDayRoute(tripId, r.number);
  refresh();
  return Math.max(0, Number(missing?.n ?? 0) - rows.length);
}

// ---------- link público do roteiro ----------

export async function enableShare(tripId: string): Promise<string> {
  await assertTripAccess(tripId);
  const cur = await queryOne<{ share_token: string | null }>(`SELECT share_token FROM trips WHERE id = ?`, [tripId]);
  if (cur?.share_token) return cur.share_token;
  const t = token(16);
  await execute(`UPDATE trips SET share_token = ? WHERE id = ?`, [t, tripId]);
  refresh();
  return t;
}

export async function disableShare(tripId: string) {
  await assertTripAccess(tripId);
  await execute(`UPDATE trips SET share_token = NULL WHERE id = ?`, [tripId]);
  refresh();
}

// ---------- criar viagem com a IA ----------

export async function createTripWithAi(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const text = str(f, "text", 3000);
  if (text.length < 8) return { error: "Conte para onde, quando e com quem." };
  if (!hasAi()) return { error: "A Rota IA ainda não foi ligada: falta a chave ANTHROPIC_API_KEY no servidor." };
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  let plan: Awaited<ReturnType<typeof planTrip>>;
  try {
    plan = await planTrip(text, today);
  } catch (e) {
    return { error: aiErrorMessage(e) };
  }
  if (plan.missing.trim()) return { error: plan.missing.trim() };
  const start = plan.start_date, end = plan.end_date;
  if (!isDate(start) || !isDate(end) || end < start) return { error: "Não entendi as datas. Diga o dia de ida e de volta." };
  const nDays = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  if (nDays > 30) return { error: "Pela IA, viagens de até 30 dias. Para mais, crie pelo formulário." };

  const title = plan.title.trim().slice(0, 120) || plan.destination.slice(0, 120);
  const destination = plan.destination.trim().slice(0, 120);
  const origin = plan.origin.trim().slice(0, 120) || "Casa";
  if (!destination) return { error: "Para onde é a viagem?" };

  // Um dia por data; o que a IA mandou entra no número certo.
  const byNumber = new Map(plan.days.map((d) => [d.number, d]));
  const days = Array.from({ length: nDays }, (_, i) => {
    const d = byNumber.get(i + 1);
    const o = (d?.origin.trim() || (i === 0 ? origin : destination)).slice(0, 120);
    const dest = (d?.destination.trim() || destination).slice(0, 120);
    return { number: i + 1, date: addDays(start, i), origin: o, destination: dest, plan: d?.plan.trim().slice(0, 2000) || null };
  });

  // Coordenadas das cidades (a fila do Nominatim espaça os pedidos); o resto é calculado depois.
  const names = [...new Set([origin, destination, ...days.flatMap((d) => [d.origin, d.destination])])].slice(0, 10);
  const geo = new Map<string, Awaited<ReturnType<typeof geocode>>>();
  for (const n of names) geo.set(n, await geocode(n));
  const at = (n: string) => geo.get(n) ?? null;

  const id = newId();
  await transaction(async (conn) => {
    await execute(
      `INSERT INTO trips (id, owner_id, title, destination, summary, kind, start_date, end_date, estimated_cost, currency, saved, monthly_saving, inbox_token)
       VALUES (?,?,?,?,?,?,?,?,?,?,0,0,?)`,
      [id, user.id, title, destination, plan.summary.trim().slice(0, 160) || null, plan.kind, start, end,
       Math.max(0, Math.round(plan.estimated_cost * 100)), plan.currency, token(9)],
      conn,
    );
    await execute(`INSERT INTO trip_members (id, trip_id, user_id, nickname, role) VALUES (?,?,?,?, 'organizer')`,
      [newId(), id, user.id, user.name.split(" ")[0]], conn);
    for (const d of days) {
      const oc = at(d.origin), dc = at(d.destination);
      const road = plan.kind === "road_trip" && d.number !== 1 && d.number !== nDays;
      await execute(
        `INSERT INTO days (id, trip_id, number, date, origin, origin_lat, origin_lng, destination, dest_lat, dest_lng, plan, drive_limit_minutes)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [newId(), id, d.number, d.date, d.origin, oc?.lat ?? null, oc?.lng ?? null, d.destination, dc?.lat ?? null, dc?.lng ?? null, d.plan, road ? 300 : null],
        conn,
      );
    }
    for (const item of plan.checklist.map((c) => c.trim().slice(0, 200)).filter(Boolean).slice(0, 10))
      await execute(`INSERT INTO checklist_items (id, trip_id, text) VALUES (?,?,?)`, [newId(), id, item], conn);
    const to = at(destination);
    if (to) {
      await execute(`INSERT INTO places (id, user_id, name, note, status, lat, lng, trip_id, country, country_code) VALUES (?,?,?,?, 'planned', ?,?,?,?,?)`,
        [newId(), user.id, destination, title, to.lat, to.lng, id, to.country, to.country_code], conn);
    }
  });
  redirect(`/viagem/${id}/roteiro`);
}
