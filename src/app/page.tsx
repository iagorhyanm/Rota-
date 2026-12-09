import Link from "next/link";
import { Bell, PiggyBank, Plus, Sparkles, Ticket, Users } from "lucide-react";
import { Countdown, InsightCard, TripCarousel } from "@/components/home/home-parts";
import { TodayCard } from "@/components/home/today-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dot } from "@/components/ui/chip";
import { Screen } from "@/components/ui/page";
import { Tile, TileRow } from "@/components/ui/tile";
import { formatDate } from "@/lib/format";
import { initials, tripCardTitle, tripHref, tripMonth } from "@/lib/trip-display";
import { useExamples } from "@/server/actions/auth";
import { requireUser } from "@/server/auth";
import { homeInsights } from "@/server/insights";
import { getDays, listTrips } from "@/server/repo";
import { savingsFor } from "@/server/savings";

export default async function HomePage() {
  const user = await requireUser("/");
  const all = await listTrips(user.id);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = all.filter((t) => t.end_date >= today);
  const trips = (upcoming.length ? upcoming : all).map((t) => ({
    id: t.id,
    title: tripCardTitle(t),
    subtitle: t.subtitle ?? t.summary ?? "",
    startDate: t.start_date,
    dateLabel: t.date_label ?? (t.kind === "road_trip" ? tripMonth(t) : formatDate(t.start_date)),
    summary: t.summary ?? "",
    pending: t.pending,
    href: tripHref(t),
  }));
  const next = upcoming[0] ?? all[0];
  const groupTrip = upcoming.find((t) => t.kind === "road_trip") ?? next;
  const [insights, savings] = next
    ? await Promise.all([homeInsights(user.id, all), savingsFor(next)])
    : [[], null];
  const insight = insights[0];
  // Viagem acontecendo agora (data de Brasília): o dia de hoje vai para o topo.
  const localToday = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const live = all.find((t) => t.start_date <= localToday && t.end_date >= localToday);
  const liveDays = live ? await getDays(live.id) : [];
  const liveDay = liveDays.find((d) => d.date === localToday);
  const unread = insights.length;

  return (
    <Screen gap="gap-[18px]">
      <header className="flex items-center justify-between">
        <Link href="/conta" className="flex items-center gap-2.5 text-ink" aria-label="Sua conta">
          <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-primary text-base font-semibold text-white">
            {initials(user.name).slice(0, 1)}
          </span>
          <span className="flex flex-col">
            <span className="text-xs text-muted">Bem-vindo de volta</span>
            <span className="text-[15px] font-semibold">{user.name.split(" ")[0]}</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {savings && savings.onTrack !== null && (
            <Link
              href={`/viagem/${next.id}/guardar`}
              className="flex h-8 items-center gap-1.5 rounded-2xl border border-line bg-surface px-3 text-xs font-semibold text-ink"
            >
              <Dot color={savings.onTrack ? "var(--success)" : "var(--warn-icon)"} />
              {savings.onTrack ? "Meta em dia" : "Meta atrasada"}
            </Link>
          )}
          <Link
            href="/avisos"
            aria-label={unread ? `Avisos, ${unread} novos` : "Avisos"}
            className="relative flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
          >
            <Bell size={20} strokeWidth={1.8} aria-hidden />
            {unread > 0 && <span aria-hidden className="absolute top-2.5 right-2.5 size-2 rounded-full bg-warn-icon ring-2 ring-white" />}
          </Link>
        </div>
      </header>

      {live && liveDay && <TodayCard trip={live} day={liveDay} total={liveDays.length} />}

      {next ? (
        <>
          <Link href={`/viagem/${next.id}`} className="flex flex-col gap-1.5 text-ink">
            <p className="text-[13px] text-muted">{live?.id === next.id ? "Em viagem" : "Próxima viagem"}</p>
            <p className="text-[46px] leading-[52px] font-semibold tracking-[-0.035em]">
              {next.destination}
              {next.destination_region && <span className="text-faint"> · {next.destination_region}</span>}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium">
                {[next.event ?? next.summary, formatDate(next.start_date)].filter(Boolean).join(" · ")}
              </span>
              <Countdown date={next.start_date} />
            </div>
          </Link>

          <TripCarousel trips={trips} />

          <TileRow>
            <Tile dark href="/viagem/nova" icon={<Plus size={20} strokeWidth={1.8} aria-hidden />} label="Nova viagem" />
            <Tile href={`/viagem/${next.id}`} icon={<Ticket size={20} strokeWidth={1.8} aria-hidden />} label="Reservas" />
            <Tile href={`/viagem/${next.id}/guardar`} icon={<PiggyBank size={20} strokeWidth={1.8} aria-hidden />} label="Guardar" />
            <Tile href={`/viagem/${groupTrip.id}/grupo`} icon={<Users size={20} strokeWidth={1.8} aria-hidden />} label="Grupo" />
          </TileRow>

          {insight && <InsightCard insightKey={insight.key} text={insight.text} when={insight.when} href={insight.href} cta={insight.cta} />}
        </>
      ) : (
        <Card className="flex flex-col gap-3 p-5">
          <p className="text-[26px] leading-[30px] font-semibold tracking-[-0.02em]">Nenhuma viagem ainda</p>
          <p className="text-sm leading-5 text-muted">
            Crie a primeira viagem ou comece com os exemplos (Belém, motorhome pelo Oeste e NY · Orlando · Miami) para ver tudo funcionando.
          </p>
          <div className="flex gap-2">
            <ButtonLink href="/viagem/nova" size="lg" block>
              <Plus size={18} strokeWidth={1.8} aria-hidden className="mr-1.5" />
              Nova viagem
            </ButtonLink>
            <form action={useExamples} className="flex flex-1">
              <Button type="submit" size="lg" variant="secondary" block>
                <Sparkles size={16} strokeWidth={1.8} aria-hidden className="mr-1.5" />
                Usar exemplos
              </Button>
            </form>
          </div>
        </Card>
      )}
    </Screen>
  );
}
