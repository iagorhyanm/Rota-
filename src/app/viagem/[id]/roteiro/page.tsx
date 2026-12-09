import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Droplet, Fuel, MapPin, Tent, type LucideIcon } from "lucide-react";
import { RouteMapIllustration } from "@/components/trip/route-map-illustration";
import { TripTabs } from "@/components/trip/trip-tabs";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import type { IconTone } from "@/components/ui/icon-circle";
import { ListCard, ListRow } from "@/components/ui/list-row";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { formatDate, weekdayShort } from "@/lib/format";
import { demoTodayByTrip, getDays, getPois, getTrip } from "@/lib/seed";
import type { PoiType, Trip } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]/roteiro">): Promise<Metadata> {
  const { id } = await params;
  const trip = getTrip(id);
  return { title: trip ? `Roteiro · ${trip.title}` : "Roteiro" };
}

const poiUi: Record<PoiType, { icon: LucideIcon; tone: IconTone }> = {
  fuel: { icon: Fuel, tone: "warn" },
  camping: { icon: Tent, tone: "mint" },
  water: { icon: Droplet, tone: "soft" },
  attraction: { icon: MapPin, tone: "soft" },
};

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

function MotorhomeView({ trip }: { trip: Trip }) {
  const days = getDays(trip.id);
  const todayNumber = demoTodayByTrip[trip.id] ?? 1;
  const day = days.find((d) => d.number === todayNumber) ?? days[0];
  const pois = getPois(trip.id, day.number);
  const driven = day.driveMinutes ?? 0;
  const limit = (day.driveLimitHours ?? 0) * 60;
  const pct = limit ? Math.min(100, Math.round((driven / limit) * 100)) : 0;

  return (
    <div className="pb-0">
      <div className="relative">
        <RouteMapIllustration todayLabel={`${day.destination} · hoje`} />
        <BackLink href={`/viagem/${trip.id}`} glass className="absolute top-[52px] left-4" />
      </div>
      <BottomSheet>
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted">
              Dia {day.number} de {days.length}
            </span>
            <h1 className="text-[26px] leading-[30px] font-semibold tracking-[-0.02em]">
              {day.origin} → {day.destination}
            </h1>
          </div>
          <Chip tone="mint">Hoje</Chip>
        </div>

        {limit > 0 && (
          <GlassCard className="flex flex-col gap-2.5 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[28px] font-semibold tracking-[-0.03em]">
                {formatHours(driven)}
                <span className="text-sm font-medium text-muted"> dirigindo</span>
              </span>
              <span className="text-xs text-muted">limite do grupo: {formatHours(limit)}</span>
            </div>
            <div
              role="progressbar"
              aria-label="Tempo dirigindo hoje"
              aria-valuemin={0}
              aria-valuemax={limit}
              aria-valuenow={driven}
              aria-valuetext={`${formatHours(driven)} de ${formatHours(limit)}`}
              className="h-1.5 rounded-[3px] bg-primary/12"
            >
              <div className="h-1.5 rounded-[3px] bg-primary" style={{ width: `${pct}%` }} />
            </div>
          </GlassCard>
        )}

        {pois.length > 0 && (
          <ListCard>
            {pois.map((p) => {
              const ui = poiUi[p.type];
              const Icon = ui.icon;
              return (
                <ListRow
                  key={p.id}
                  icon={<Icon size={20} strokeWidth={1.8} />}
                  iconTone={ui.tone}
                  title={p.name}
                  subtitle={p.note}
                />
              );
            })}
          </ListCard>
        )}
      </BottomSheet>
    </div>
  );
}

function DayListView({ trip }: { trip: Trip }) {
  const days = getDays(trip.id);
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title={trip.title} subtitle={trip.headerSubtitle} />
      <TripTabs tripId={trip.id} active="roteiro" />
      <ListCard>
        {days.map((d) => (
          <ListRow
            key={d.number}
            icon={<span className="text-[13px] font-semibold">{d.number}</span>}
            title={d.origin === d.destination ? d.destination : `${d.origin} → ${d.destination}`}
            subtitle={`Dia ${d.number} · ${weekdayShort(d.date)} · ${formatDate(d.date)}`}
          />
        ))}
      </ListCard>
    </Screen>
  );
}

export default async function TripRoutePage({ params }: PageProps<"/viagem/[id]/roteiro">) {
  const { id } = await params;
  const trip = getTrip(id);
  if (!trip) notFound();
  return trip.kind === "road_trip" ? <MotorhomeView trip={trip} /> : <DayListView trip={trip} />;
}
