import type { Metadata } from "next";
import { GroupBody, InvitePanel, LiveRefresh, type GroupMember, type TransferLine } from "@/components/trip/group-parts";
import { TripTabs } from "@/components/trip/trip-tabs";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { balances, transfers } from "@/lib/balances";
import { cn } from "@/lib/cn";
import { formatBRL, formatDate } from "@/lib/format";
import { initials } from "@/lib/trip-display";
import { getDays, getExpenses, getMembers, getPolls, getSettlements, requireTrip } from "@/server/repo";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]/grupo">): Promise<Metadata> {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  return { title: `Grupo · ${trip.title}` };
}

const AVATAR_TONES = ["bg-primary text-white", "bg-mint text-primary", "bg-track text-primary"];
const MAX_AVATARS = 5;

export default async function TripGroupPage({ params }: PageProps<"/viagem/[id]/grupo">) {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  const [rawMembers, polls, rawExpenses, settlements, days] = await Promise.all([
    getMembers(trip.id),
    getPolls(trip.id, trip.my_member_id),
    getExpenses(trip.id),
    getSettlements(trip.id),
    getDays(trip.id),
  ]);

  const members: GroupMember[] = rawMembers.map((m) => ({
    id: m.id,
    nickname: m.id === trip.my_member_id ? "Você" : m.nickname,
    hasAccount: !!m.user_id,
    isMe: m.id === trip.my_member_id,
    role: m.role,
  }));
  const name = (mid: string) => (mid === trip.my_member_id ? "você" : rawMembers.find((m) => m.id === mid)?.nickname ?? "Alguém");
  const shown = rawMembers.slice(0, MAX_AVATARS);
  const extra = rawMembers.length - shown.length;

  const expenses = rawExpenses.map((e) => ({
    id: e.id,
    label: `${e.description} · ${e.payer_member_id === trip.my_member_id ? "você pagou" : `${name(e.payer_member_id)} pagou`}`,
    amount: e.currency === "BRL" ? formatBRL(e.amount_brl) : `${formatBRL(e.amount_brl)}`,
    mine: e.payer_member_id === trip.my_member_id || trip.my_role === "organizer",
  }));
  const bal = balances(rawMembers.map((m) => m.id), rawExpenses, settlements);
  const all = transfers(bal);
  const mine = all.filter((t) => t.from === trip.my_member_id || t.to === trip.my_member_id);
  const shownTransfers: TransferLine[] = (mine.length ? mine : all).map((t) => ({
    ...t,
    fromName: t.from === trip.my_member_id ? "Você" : name(t.from),
    toName: t.to === trip.my_member_id ? "você" : name(t.to),
  }));

  // Visão simples: o dia de hoje durante a viagem; antes, o primeiro dia com plano.
  const today = new Date().toISOString().slice(0, 10);
  const planDay = days.find((d) => d.date === today) ?? days.find((d) => d.plan) ?? days[0];
  const simplePlan = planDay
    ? {
        title: planDay.origin === planDay.destination ? planDay.destination : `${planDay.origin} → ${planDay.destination}`,
        dayLabel: planDay.date === today ? `Hoje · dia ${planDay.number}` : `Dia ${planDay.number} · ${formatDate(planDay.date)}`,
        lines: (planDay.plan ?? "").split("\n").map((l) => l.trim()).filter(Boolean),
        reminder: planDay.reminder,
      }
    : undefined;

  return (
    <Screen>
      <LiveRefresh />
      <BackLink href={`/viagem/${trip.id}`} />
      <PageHeader title="Grupo da viagem" subtitle={[trip.title, trip.group_label].filter(Boolean).join(" · ")} />

      <div className="flex flex-wrap items-center justify-between gap-y-2">
        <ul className="flex" aria-label={`${rawMembers.length} pessoas no grupo`}>
          {shown.map((m, i) => (
            <li
              key={m.id}
              title={m.nickname}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold",
                i > 0 && "-ml-2.5",
                m.id === trip.my_member_id ? AVATAR_TONES[0] : AVATAR_TONES[(i % (AVATAR_TONES.length - 1)) + 1],
              )}
            >
              <span aria-hidden>{m.id === trip.my_member_id ? "Eu" : initials(m.nickname)}</span>
              <span className="sr-only">{m.id === trip.my_member_id ? "Você" : m.nickname}</span>
            </li>
          ))}
          {extra > 0 && (
            <li className="-ml-2.5 flex size-11 items-center justify-center rounded-full border-2 border-white bg-surface text-[11px] font-bold text-muted">
              <span aria-hidden>+{extra}</span>
              <span className="sr-only">e mais {extra}</span>
            </li>
          )}
        </ul>
        <InvitePanel tripId={trip.id} members={members} isOrganizer={trip.my_role === "organizer"} />
      </div>

      <GroupBody
        tripId={trip.id}
        isOrganizer={trip.my_role === "organizer"}
        members={members}
        polls={polls}
        expenses={expenses}
        myBalance={bal[trip.my_member_id] ?? 0}
        myTransfers={shownTransfers}
        simplePlan={simplePlan}
      />
      <TripTabs tripId={trip.id} active="grupo" />
    </Screen>
  );
}
