import Link from "next/link";
import { Bell, PiggyBank, Plus, Ticket, Users } from "lucide-react";
import { Countdown, InsightCard, TripCarousel } from "@/components/home/home-parts";
import { Dot } from "@/components/ui/chip";
import { Screen } from "@/components/ui/page";
import { Tile, TileRow } from "@/components/ui/tile";
import { formatDate } from "@/lib/format";
import { homeInsight, me, pendingCount, tripsByDate } from "@/lib/seed";

function tripHref(t: { id: string; kind: string }) {
  // Road trip abre direto no roteiro (modo motorhome), como na referência.
  return t.kind === "road_trip" ? `/viagem/${t.id}/roteiro` : `/viagem/${t.id}`;
}

export default function HomePage() {
  const trips = tripsByDate().map((t) => ({ ...t, pending: pendingCount(t.id), href: tripHref(t) }));
  const next = trips[0];
  const groupTrip = trips.find((t) => t.kind === "road_trip") ?? next;

  return (
    <Screen gap="gap-[18px]">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-11 items-center justify-center rounded-full bg-primary text-base font-semibold text-white"
          >
            {me.initials}
          </span>
          <span className="flex flex-col">
            <span className="text-xs text-muted">Bem-vindo de volta</span>
            <span className="text-[15px] font-semibold">{me.name}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-8 items-center gap-1.5 rounded-2xl border border-line bg-surface px-3 text-xs font-semibold">
            <Dot color="var(--success)" />
            Meta em dia
          </span>
          <button
            type="button"
            aria-label="Notificações"
            className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
          >
            <Bell size={20} strokeWidth={1.8} aria-hidden />
          </button>
        </div>
      </header>

      <Link href={`/viagem/${next.id}`} className="flex flex-col gap-1.5 text-ink">
        <p className="text-[13px] text-muted">Próxima viagem</p>
        <p className="text-[46px] leading-[52px] font-semibold tracking-[-0.035em]">
          {next.destination}
          {next.destinationRegion && <span className="text-faint"> · {next.destinationRegion}</span>}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-medium">
            {next.event ?? next.summary} · {formatDate(next.startDate)}
          </span>
          <Countdown date={next.startDate} />
        </div>
      </Link>

      <TripCarousel trips={trips} />

      <TileRow>
        <Tile dark icon={<Plus size={20} strokeWidth={1.8} aria-hidden />} label="Nova viagem" />
        <Tile href={`/viagem/${next.id}`} icon={<Ticket size={20} strokeWidth={1.8} aria-hidden />} label="Reservas" />
        <Tile icon={<PiggyBank size={20} strokeWidth={1.8} aria-hidden />} label="Guardar" />
        <Tile
          href={`/viagem/${groupTrip.id}/grupo`}
          icon={<Users size={20} strokeWidth={1.8} aria-hidden />}
          label="Grupo"
        />
      </TileRow>

      <InsightCard text={homeInsight.text} when={homeInsight.when} />
    </Screen>
  );
}
