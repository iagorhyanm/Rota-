import type { Metadata } from "next";
import { QuickSave, SavingsPlanForm } from "@/components/trip/savings-forms";
import { DarkCard, GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { BackLink, PageHeader, Screen, SectionHeader } from "@/components/ui/page";
import { formatBRL } from "@/lib/format";
import { requireTrip } from "@/server/repo";
import { savingsFor } from "@/server/savings";

export const metadata: Metadata = { title: "Guardar" };

const CUR = { USD: "Dólar", EUR: "Euro", BRL: "Real" } as const;

export default async function SavingsPage({ params }: PageProps<"/viagem/[id]/guardar">) {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  const s = await savingsFor(trip);
  const pct = s.goalBRL ? Math.min(100, Math.round((s.saved / s.goalBRL) * 100)) : 0;
  const pctLabel = `${pct}%`;

  return (
    <Screen>
      <BackLink href={`/viagem/${trip.id}`} />
      <PageHeader title="Guardar" subtitle={`${trip.title} · meta em reais`} />

      <DarkCard as="section" aria-label="Meta" className="flex flex-col gap-3 p-[18px]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-on-dark-accent">Guardado</span>
          {s.onTrack !== null && (
            <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-primary">
              {s.onTrack ? "Meta em dia" : "Precisa acelerar"}
            </span>
          )}
        </div>
        <p className="text-[34px] leading-[38px] font-semibold tracking-[-0.03em]">{formatBRL(s.saved)}</p>
        <p className="text-[13px] text-on-dark-muted">
          {s.goalBRL !== null ? `de ${formatBRL(s.goalBRL)} · ${pctLabel}` : "Sem cotação agora para converter a meta."}
        </p>
        <div role="progressbar" aria-label="Progresso da meta" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 rounded-[3px] bg-white/15">
          <div className="h-1.5 rounded-[3px] bg-mint" style={{ width: `${pct}%` }} />
        </div>
      </DarkCard>

      <GlassCard className="flex flex-col gap-2 p-4">
        <dl className="flex flex-col gap-2 text-[13px]">
          <div className="flex justify-between"><dt className="text-muted">Guardando por mês</dt><dd className="font-semibold">{formatBRL(s.monthly)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Meses até a viagem</dt><dd className="font-semibold">{s.months}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Chega na viagem com</dt><dd className="font-semibold">{formatBRL(s.projected)}</dd></div>
          {s.neededMonthly !== null && s.onTrack === false && (
            <div className="flex justify-between"><dt className="text-muted">Para fechar a tempo</dt><dd className="font-semibold text-warn-text">{formatBRL(s.neededMonthly)}/mês</dd></div>
          )}
          {s.doneMonth && <div className="flex justify-between"><dt className="text-muted">Meta fecha em</dt><dd className="font-semibold">{s.doneMonth}</dd></div>}
        </dl>
      </GlassCard>

      {trip.currency !== "BRL" && (
        <GlassCard className="flex items-center justify-between gap-3 p-4">
          <span className="flex flex-col gap-0.5">
            <span className="text-xs text-muted">{CUR[trip.currency]} hoje</span>
            <span className="text-lg font-semibold">{s.fx ? formatBRL(Math.round(s.fx.rate * 100)) : "indisponível"}</span>
          </span>
          {s.fx?.changePct != null && (
            <Chip tone={s.fx.changePct < 0 ? "success" : "warn"}>
              {s.fx.changePct < 0 ? "caiu" : "subiu"} {Math.abs(s.fx.changePct).toFixed(1).replace(".", ",")}% em 7 dias
            </Chip>
          )}
        </GlassCard>
      )}

      <QuickSave tripId={trip.id} />
      <SectionHeader title="Plano" />
      <SavingsPlanForm trip={trip} />
    </Screen>
  );
}
