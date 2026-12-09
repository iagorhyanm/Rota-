import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GroupBody } from "@/components/trip/group-parts";
import { Button } from "@/components/ui/button";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import { demoBalances, getDays, getExpenses, getMember, getMembers, getPoll, getTrip, simplePlans } from "@/lib/seed";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]/grupo">): Promise<Metadata> {
  const { id } = await params;
  const trip = getTrip(id);
  return { title: trip ? `Grupo · ${trip.title}` : "Grupo" };
}

const AVATAR_TONES = ["bg-primary text-white", "bg-mint text-primary", "bg-track text-primary"];
const MAX_AVATARS = 5;

export default async function TripGroupPage({ params }: PageProps<"/viagem/[id]/grupo">) {
  const { id } = await params;
  const trip = getTrip(id);
  if (!trip) notFound();

  const members = getMembers(trip.id);
  const shown = members.slice(0, MAX_AVATARS);
  const extra = members.length - shown.length;

  const expenses = getExpenses(trip.id).map((e) => {
    const payer = getMember(e.payerId);
    const who = payer?.isMe ? "você pagou" : `${payer?.nickname ?? "Alguém"} pagou`;
    return { id: e.id, label: `${e.description} · ${who}`, amount: formatBRL(e.amount) };
  });
  const balance = demoBalances[trip.id];
  const balanceLabel =
    balance === undefined ? undefined : balance >= 0 ? `Você recebe ${formatBRL(balance)}` : `Você deve ${formatBRL(-balance)}`;

  const plan = simplePlans[trip.id];
  const planDay = plan && getDays(trip.id).find((d) => d.number === plan.dayNumber);
  const simplePlan =
    plan && planDay
      ? {
          title: planDay.origin === planDay.destination ? planDay.destination : `${planDay.origin} → ${planDay.destination}`,
          dayLabel: `Hoje · dia ${plan.dayNumber}`,
          lines: plan.lines,
          reminder: plan.reminder,
        }
      : undefined;

  return (
    <Screen>
      <BackLink href={`/viagem/${trip.id}`} />
      <PageHeader title="Grupo da viagem" subtitle={`${trip.title} · ${trip.groupSubtitle}`} />

      <div className="flex items-center justify-between">
        <ul className="flex" aria-label={`${members.length} pessoas no grupo`}>
          {shown.map((m, i) => (
            <li
              key={m.id}
              title={m.nickname}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold",
                i > 0 && "-ml-2.5",
                m.isMe ? AVATAR_TONES[0] : AVATAR_TONES[i % AVATAR_TONES.length],
              )}
            >
              <span aria-hidden>{m.initials}</span>
              <span className="sr-only">{m.nickname}</span>
            </li>
          ))}
          {extra > 0 && (
            <li className="-ml-2.5 flex size-11 items-center justify-center rounded-full border-2 border-white bg-surface text-[11px] font-bold text-muted">
              <span aria-hidden>+{extra}</span>
              <span className="sr-only">e mais {extra}</span>
            </li>
          )}
        </ul>
        <Button variant="outline">Convidar</Button>
      </div>

      <GroupBody poll={getPoll(trip.id)} expenses={expenses} balanceLabel={balanceLabel} simplePlan={simplePlan} />
    </Screen>
  );
}
