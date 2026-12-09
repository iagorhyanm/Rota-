"use client";

import { Sparkles } from "lucide-react";
import { useActionState } from "react";
import { DarkCard } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { createTripWithAi } from "@/server/actions/trips";

/** Descreve a viagem do seu jeito; a Rota cria a viagem com todos os dias planejados e o checklist. */
export function AiTripCard() {
  const [state, action, pending] = useActionState(createTripWithAi, undefined);
  return (
    <DarkCard as="form" action={action} className="flex flex-col gap-2.5 p-[18px]">
      <div className="flex items-center gap-2.5">
        <IconCircle tone="glass" size={32}>
          <Sparkles size={18} strokeWidth={1.8} />
        </IconCircle>
        <h2 className="text-[15px] font-semibold">Criar com a IA</h2>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] leading-[19px] text-on-dark-muted">
          Diga para onde, quando e com quem. A Rota monta os dias, o plano de cada um e o checklist.
        </span>
        <textarea
          name="text"
          required
          rows={4}
          maxLength={3000}
          placeholder="Ex.: De 10 a 15 de julho em Gramado e Canela, saindo de Porto Alegre de carro, com minha mãe e duas crianças. Queremos chocolate, fondue e parque."
          className="min-h-28 rounded-2xl bg-white/10 p-3 text-[13px] leading-5 text-white placeholder:text-on-dark-muted focus:outline-none focus:ring-2 focus:ring-mint"
        />
      </label>
      {state?.error && <p role="alert" className="text-[13px] font-semibold text-on-dark-accent">{state.error}</p>}
      <button type="submit" disabled={pending} className="hit h-11 rounded-full bg-mint text-[13px] font-bold text-primary disabled:opacity-60">
        {pending ? "Montando a viagem… (até 1 minuto)" : "Montar viagem"}
      </button>
    </DarkCard>
  );
}
