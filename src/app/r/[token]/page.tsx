import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapView, type MapLine, type MapPoint } from "@/components/map/map-view";
import { NavButtons } from "@/components/trip/nav-buttons";
import { Card, GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Screen } from "@/components/ui/page";
import { formatDate, weekdayShort } from "@/lib/format";
import type { Day, Trip } from "@/lib/types";
import { query, queryOne } from "@/server/db";

// Página pública (sem login): só o roteiro. Nada de valores, reservas, grupo ou gastos.
export const metadata: Metadata = { title: "Roteiro", robots: { index: false, follow: false } };

type DayRow = Day & { route_geojson: string | null };

export default async function SharedTripPage({ params }: PageProps<"/r/[token]">) {
  const { token } = await params;
  if (!/^[\w-]{16,32}$/.test(token)) notFound();
  const trip = await queryOne<Pick<Trip, "id" | "title" | "destination" | "start_date" | "end_date" | "kind" | "subtitle">>(
    `SELECT id, title, destination, start_date, end_date, kind, subtitle FROM trips WHERE share_token = ?`,
    [token],
  );
  if (!trip) notFound();
  const days = await query<DayRow>(
    `SELECT id, trip_id, number, date, origin, origin_lat, origin_lng, destination, dest_lat, dest_lng, drive_minutes, drive_km,
            drive_limit_minutes, plan, reminder, route_geojson FROM days WHERE trip_id = ? ORDER BY number`,
    [trip.id],
  );
  const today = new Date().toISOString().slice(0, 10);
  const until = Math.ceil((Date.parse(trip.start_date) - Date.parse(today)) / 86400000);

  const lines: MapLine[] = [];
  const points: MapPoint[] = [];
  for (const d of days) {
    if (d.route_geojson && d.route_geojson !== "{}") {
      try {
        const c = (JSON.parse(d.route_geojson) as { coordinates?: [number, number][] }).coordinates;
        if (Array.isArray(c)) lines.push({ coords: c, kind: "today" });
      } catch {}
    }
    if (d.dest_lat != null && !points.some((p) => p.lat === d.dest_lat && p.lng === d.dest_lng))
      points.push({ lat: d.dest_lat, lng: d.dest_lng!, color: "#0E2E28", size: 14, title: d.destination });
  }

  return (
    <Screen>
      <GlassCard className="flex flex-col gap-1.5 p-5">
        <span className="text-xs font-semibold text-muted">Roteiro compartilhado</span>
        <h1 className="text-[28px] leading-8 font-semibold tracking-[-0.02em]">{trip.title}</h1>
        <p className="text-[13px] text-muted">
          {trip.destination} · {formatDate(trip.start_date)} a {formatDate(trip.end_date)} · {days.length} {days.length === 1 ? "dia" : "dias"}
        </p>
        {until > 0 && <Chip tone="mint" className="mt-1 self-start">Faltam {until} {until === 1 ? "dia" : "dias"}</Chip>}
      </GlassCard>

      {points.length > 0 && (
        <MapView className="h-[220px] rounded-card border border-white" points={points} lines={lines} label={`Mapa do roteiro: ${trip.destination}`} padding={36} />
      )}

      <ol className="flex flex-col gap-3">
        {days.map((d) => {
          const isToday = d.date === today;
          const move = d.origin !== d.destination;
          return (
            <Card as="li" key={d.number} className={isToday ? "flex flex-col gap-2.5 border-primary p-4" : "flex flex-col gap-2.5 p-4"}>
              <div className="flex items-start justify-between gap-2">
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-xs text-muted">Dia {d.number} · {weekdayShort(d.date)}, {formatDate(d.date)}</span>
                  <span className="text-[17px] leading-[22px] font-semibold">{move ? `${d.origin} → ${d.destination}` : d.destination}</span>
                </span>
                {isToday && <Chip tone="mint">Hoje</Chip>}
              </div>
              {d.drive_minutes != null && move && (
                <span className="text-xs text-muted">
                  {Math.floor(d.drive_minutes / 60)}h{String(d.drive_minutes % 60).padStart(2, "0")} de estrada{d.drive_km ? ` · ${d.drive_km} km` : ""}
                </span>
              )}
              {d.plan && (
                <ul className="flex flex-col gap-1">
                  {d.plan.split("\n").filter(Boolean).map((l, i) => (
                    <li key={i} className="text-sm leading-5">{l}</li>
                  ))}
                </ul>
              )}
              {trip.kind === "road_trip" && move && <NavButtons day={d} />}
            </Card>
          );
        })}
      </ol>
      <p className="pb-6 text-center text-xs text-faint">Feito com Rota</p>
    </Screen>
  );
}
