import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Droplet, Fuel, MapPin, Pencil, Tent, type LucideIcon } from "lucide-react";
import { MapView, type MapLine, type MapPoint } from "@/components/map/map-view";
import { NavButtons } from "@/components/trip/nav-buttons";
import { RouteComputer } from "@/components/trip/route-computer";
import { TripTabs } from "@/components/trip/trip-tabs";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Card, GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import type { IconTone } from "@/components/ui/icon-circle";
import { ListCard, ListRow } from "@/components/ui/list-row";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { formatDate, weekdayShort } from "@/lib/format";
import { tripHeader } from "@/lib/trip-display";
import type { Day, PoiType } from "@/lib/types";
import { getDays, getPois, requireTrip, type TripWithCounts } from "@/server/repo";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]/roteiro">): Promise<Metadata> {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  return { title: `Roteiro · ${trip.title}` };
}

const poiUi: Record<PoiType, { icon: LucideIcon; tone: IconTone; color: string }> = {
  fuel: { icon: Fuel, tone: "warn", color: "#9A5B0B" },
  camping: { icon: Tent, tone: "mint", color: "#1F9D6B" },
  water: { icon: Droplet, tone: "soft", color: "#2F6FB0" },
  attraction: { icon: MapPin, tone: "soft", color: "#5B6BB5" },
};

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

type DayRow = Day & { route_geojson?: string | null };

function lineOf(d: DayRow): [number, number][] | null {
  if (d.route_geojson) {
    try {
      const c = (JSON.parse(d.route_geojson) as { coordinates?: [number, number][] }).coordinates;
      if (Array.isArray(c)) return c;
    } catch {}
  }
  if (d.origin_lat != null && d.dest_lat != null && d.origin !== d.destination)
    return [[d.origin_lng!, d.origin_lat], [d.dest_lng!, d.dest_lat]];
  return null;
}

const title = (d: Day) => (d.origin === d.destination ? d.destination : `${d.origin} → ${d.destination}`);

async function MotorhomeView({ trip, days, selected }: { trip: TripWithCounts; days: DayRow[]; selected: number | null }) {
  const today = new Date().toISOString().slice(0, 10);
  const todayDay = days.find((d) => d.date === today);
  const day = days.find((d) => d.number === selected) ?? todayDay ?? days[0];
  const pois = await getPois(trip.id, day.number);
  const isToday = day.date === today;
  const driven = day.drive_minutes ?? 0;
  const limit = day.drive_limit_minutes ?? 0;
  const pct = limit ? Math.min(100, Math.round((driven / limit) * 100)) : 0;
  const over = limit > 0 && driven > limit;
  // Dentro dos EUA/viagem: trechos longos de avião (ida/volta) não entram no mapa.
  const lines: MapLine[] = days
    .filter((d) => d.number === day.number || (d.drive_km ?? 0) < 1500)
    .map((d) => ({ d, c: lineOf(d) }))
    .filter((x) => x.c && ((x.d.route_geojson && x.d.route_geojson !== "{}") || x.d.number === day.number))
    .map((x) => ({ coords: x.c!, kind: x.d.number === day.number ? "today" : "other" }));
  const points: MapPoint[] = [];
  if (day.dest_lat != null) points.push({ lat: day.dest_lat, lng: day.dest_lng!, color: "#0E2E28", label: `${day.destination}${isToday ? " · hoje" : ""}`, size: 18 });
  if (day.origin_lat != null && day.origin !== day.destination) points.push({ lat: day.origin_lat, lng: day.origin_lng!, color: "#6E827C", size: 14 });
  for (const p of pois) if (p.lat != null) points.push({ lat: p.lat, lng: p.lng!, color: poiUi[p.type].color, size: 14, title: p.name });
  const missing = days.filter((d) => !d.route_geojson && d.origin !== d.destination).length;
  const prev = days.filter((d) => d.number < day.number).at(-1);
  const next = days.find((d) => d.number > day.number);
  const href = (n: number) => `/viagem/${trip.id}/roteiro?dia=${n}`;

  return (
    <div>
      <div className="relative">
        <MapView
          className="h-[360px]"
          lines={lines}
          points={points}
          label={`Mapa da rota. ${title(day)}.`}
          padding={{ top: 90, bottom: 60, left: 40, right: 40 }}
        />
        <BackLink href={`/viagem/${trip.id}`} glass className="absolute top-[52px] left-4" />
      </div>
      <BottomSheet>
        <div className="flex items-end justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs text-muted">
              Dia {day.number} de {days.length} · {weekdayShort(day.date)}, {formatDate(day.date)}
            </span>
            <h1 className="text-[26px] leading-[30px] font-semibold tracking-[-0.02em]">{title(day)}</h1>
          </div>
          {isToday ? <Chip tone="mint">Hoje</Chip> : <Chip tone="white">{weekdayShort(day.date)}</Chip>}
        </div>

        <nav aria-label="Dias" className="flex items-center gap-2">
          {prev ? (
            <Link href={href(prev.number)} aria-label={`Dia ${prev.number}`} className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink">
              <ChevronLeft size={20} strokeWidth={1.8} aria-hidden />
            </Link>
          ) : <span className="size-11" />}
          <div className="no-scrollbar flex flex-1 gap-1.5 overflow-x-auto">
            {days.map((d) => (
              <Link
                key={d.number}
                href={href(d.number)}
                aria-current={d.number === day.number ? "page" : undefined}
                className={d.number === day.number ? "flex h-9 min-w-9 items-center justify-center rounded-[18px] bg-primary px-2.5 text-xs font-semibold text-white" : "flex h-9 min-w-9 items-center justify-center rounded-[18px] border border-line bg-surface px-2.5 text-xs font-semibold text-muted"}
              >
                {d.number}
              </Link>
            ))}
          </div>
          {next ? (
            <Link href={href(next.number)} aria-label={`Dia ${next.number}`} className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink">
              <ChevronRight size={20} strokeWidth={1.8} aria-hidden />
            </Link>
          ) : <span className="size-11" />}
        </nav>

        {day.destination && <NavButtons day={day} />}

        {limit > 0 && driven > 0 && (
          <GlassCard className="flex flex-col gap-2.5 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[28px] font-semibold tracking-[-0.03em]">
                {formatHours(driven)}
                <span className="text-sm font-medium text-muted"> dirigindo</span>
              </span>
              <span className={over ? "text-xs font-semibold text-warn-text" : "text-xs text-muted"}>
                limite do grupo: {formatHours(limit)}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Tempo dirigindo no dia"
              aria-valuemin={0}
              aria-valuemax={limit}
              aria-valuenow={Math.min(driven, limit)}
              aria-valuetext={`${formatHours(driven)} de ${formatHours(limit)}`}
              className="h-1.5 rounded-[3px] bg-primary/12"
            >
              <div className={over ? "h-1.5 rounded-[3px] bg-warn-icon" : "h-1.5 rounded-[3px] bg-primary"} style={{ width: `${pct}%` }} />
            </div>
            {day.drive_km != null && <span className="text-xs text-muted">{day.drive_km} km{over ? " · passa do limite: vale dividir o trecho" : ""}</span>}
          </GlassCard>
        )}
        <RouteComputer tripId={trip.id} missing={missing} />

        {pois.length > 0 && (
          <ListCard>
            {pois.map((p) => {
              const ui = poiUi[p.type];
              const Icon = ui.icon;
              return <ListRow key={p.id} icon={<Icon size={20} strokeWidth={1.8} />} iconTone={ui.tone} title={p.name} subtitle={p.note} />;
            })}
          </ListCard>
        )}

        {(day.plan || day.reminder) && (
          <Card className="flex flex-col gap-1.5 p-4">
            {day.plan?.split("\n").filter(Boolean).map((l) => <p key={l} className="text-sm">{l}</p>)}
            {day.reminder && <p className="text-xs text-muted">{day.reminder}</p>}
          </Card>
        )}

        <Link href={`/viagem/${trip.id}/dia/${day.number}`} className="hit flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface text-[13px] font-semibold text-ink">
          <Pencil size={16} strokeWidth={1.8} aria-hidden /> Editar dia e pontos
        </Link>
        <TripTabs tripId={trip.id} active="roteiro" />
      </BottomSheet>
    </div>
  );
}

function DayListView({ trip, days }: { trip: TripWithCounts; days: Day[] }) {
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title={trip.title} subtitle={tripHeader(trip)} />
      <TripTabs tripId={trip.id} active="roteiro" />
      <ListCard>
        {days.map((d) => (
          <li key={d.number}>
            <Link href={`/viagem/${trip.id}/dia/${d.number}`} className="flex items-center gap-3 px-1 py-3 text-ink">
              <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-icon-soft text-[13px] font-semibold text-primary">{d.number}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm font-semibold">{title(d)}</span>
                <span className="text-xs text-muted">Dia {d.number} · {weekdayShort(d.date)} · {formatDate(d.date)}</span>
                {d.plan && <span className="truncate text-xs text-muted">{d.plan.split("\n")[0]}</span>}
              </span>
              <ChevronRight size={18} strokeWidth={1.8} aria-hidden className="text-faint" />
            </Link>
          </li>
        ))}
      </ListCard>
    </Screen>
  );
}

export default async function TripRoutePage({ params, searchParams }: PageProps<"/viagem/[id]/roteiro">) {
  const { id } = await params;
  const sp = await searchParams;
  const { trip } = await requireTrip(id);
  const days = (await getDays(trip.id)) as DayRow[];
  if (days.length === 0) return <DayListView trip={trip} days={days} />;
  const n = Number(sp.dia);
  return trip.kind === "road_trip" ? <MotorhomeView trip={trip} days={days} selected={Number.isFinite(n) && n > 0 ? n : null} /> : <DayListView trip={trip} days={days} />;
}
