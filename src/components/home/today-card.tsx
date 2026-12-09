import Link from "next/link";
import { ChevronRight, CloudRain, Sun } from "lucide-react";
import { NavButtons } from "@/components/trip/nav-buttons";
import { DarkCard } from "@/components/ui/card";
import type { Day } from "@/lib/types";
import { forecast } from "@/server/geo";
import type { TripWithCounts } from "@/server/repo";

/** Durante a viagem: o dia de hoje na home (plano, clima, estrada e navegar). */
export async function TodayCard({ trip, day, total }: { trip: TripWithCounts; day: Day; total: number }) {
  const wx = day.dest_lat != null ? await forecast({ lat: day.dest_lat, lng: day.dest_lng! }, day.date) : null;
  const move = day.origin !== day.destination;
  const lines = (day.plan ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const href = trip.kind === "road_trip" ? `/viagem/${trip.id}/roteiro?dia=${day.number}` : `/viagem/${trip.id}/dia/${day.number}`;
  const rainy = (wx?.rainChance ?? 0) >= 50;
  return (
    <DarkCard as="section" aria-labelledby="today-title" className="flex flex-col gap-3 p-[18px]">
      <div className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-xs font-semibold text-on-dark-accent">Hoje · dia {day.number} de {total} · {trip.title}</span>
          <h2 id="today-title" className="text-[22px] leading-[27px] font-semibold tracking-[-0.02em]">
            {move ? `${day.origin} → ${day.destination}` : day.destination}
          </h2>
        </span>
        {wx && (
          <span className="flex shrink-0 flex-col items-end gap-0.5 text-right">
            <span className="flex items-center gap-1 text-[20px] font-semibold">
              {rainy ? <CloudRain size={18} strokeWidth={1.8} aria-hidden /> : <Sun size={18} strokeWidth={1.8} aria-hidden />}
              {Math.round(wx.max)}°
            </span>
            <span className="text-[11px] text-on-dark-muted">mín {Math.round(wx.min)}° · chuva {wx.rainChance ?? 0}%</span>
          </span>
        )}
      </div>

      {move && day.drive_minutes != null && (
        <span className="flex items-center gap-1.5 text-[13px] text-on-dark-muted">
          {Math.floor(day.drive_minutes / 60)}h{String(day.drive_minutes % 60).padStart(2, "0")} de estrada{day.drive_km ? ` · ${day.drive_km} km` : ""}
        </span>
      )}

      {lines.length > 0 && (
        <ul className="flex flex-col gap-1 rounded-2xl bg-white/8 p-3">
          {lines.slice(0, 4).map((l, i) => (
            <li key={i} className="text-[13px] leading-[19px]">{l}</li>
          ))}
          {lines.length > 4 && <li className="text-xs text-on-dark-muted">+ {lines.length - 4} no plano do dia</li>}
        </ul>
      )}
      {day.reminder && <p className="text-xs text-on-dark-muted">{day.reminder}</p>}

      {day.destination && <NavButtons day={day} dark />}
      <Link href={href} className="flex h-9 items-center justify-center gap-1 text-[13px] font-semibold text-on-dark-muted">
        Ver o dia completo <ChevronRight size={16} strokeWidth={1.8} aria-hidden />
      </Link>
    </DarkCard>
  );
}
