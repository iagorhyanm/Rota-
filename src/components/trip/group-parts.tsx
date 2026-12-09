"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, DarkCard, GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ToggleRow } from "@/components/ui/toggle";
import { cn } from "@/lib/cn";
import type { Poll } from "@/lib/types";

export type ExpenseLine = { id: string; label: string; amount: string };

type Props = {
  poll?: Poll;
  expenses: ExpenseLine[];
  balanceLabel?: string;
  simplePlan?: { title: string; dayLabel: string; lines: string[]; reminder: string };
};

/** Corpo da tela de grupo: interruptor da visão simples, votação e divisão de gastos. */
export function GroupBody({ poll, expenses, balanceLabel, simplePlan }: Props) {
  const [simple, setSimple] = useState(false);

  return (
    <>
      {simplePlan && (
        <ToggleRow
          title="Visão simples pros pais"
          description="Só o essencial do dia, letra grande"
          checked={simple}
          onChange={setSimple}
        />
      )}

      {simple && simplePlan ? (
        <DarkCard as="section" aria-label="Plano do dia" className="flex flex-col gap-3.5 p-[22px]">
          <span className="self-start rounded-full bg-mint px-2.5 py-[5px] text-xs font-bold text-primary">
            {simplePlan.dayLabel}
          </span>
          <h2 className="text-[32px] leading-9 font-semibold tracking-[-0.02em]">{simplePlan.title}</h2>
          <p className="text-xl leading-[30px]">
            {simplePlan.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <p className="text-[15px] text-on-dark-muted">{simplePlan.reminder}</p>
        </DarkCard>
      ) : (
        <div className="flex flex-col gap-3">
          {poll && <PollCard poll={poll} />}
          {expenses.length > 0 && (
            <Card as="section" aria-labelledby="expenses-title" className="flex flex-col gap-2.5 p-4">
              <h2 id="expenses-title" className="text-sm font-semibold">
                Divisão de gastos
              </h2>
              <dl className="flex flex-col gap-2.5">
                {expenses.map((e) => (
                  <div key={e.id} className="flex justify-between text-[13px]">
                    <dt className="text-muted">{e.label}</dt>
                    <dd className="font-semibold">{e.amount}</dd>
                  </div>
                ))}
              </dl>
              {balanceLabel && (
                <div className="flex items-center justify-between border-t border-line pt-3">
                  <span className="text-sm font-semibold text-success-text">{balanceLabel}</span>
                  <Button className="px-[18px]">Acertar</Button>
                </div>
              )}
            </Card>
          )}
          {!poll && expenses.length === 0 && (
            <p className="text-sm text-muted">Nenhuma votação nem gasto ainda.</p>
          )}
        </div>
      )}
    </>
  );
}

/** Votação com um voto por pessoa e resultado na hora. */
function PollCard({ poll }: { poll: Poll }) {
  const [voted, setVoted] = useState<string | null>(null);
  return (
    <GlassCard as="section" aria-labelledby={`${poll.id}-q`} className="flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between">
        <h2 id={`${poll.id}-q`} className="text-sm font-semibold">
          {poll.question}
        </h2>
        <Chip tone="white">Votação</Chip>
      </div>
      {poll.options.map((o) => {
        const mine = voted === o.id;
        const votes = o.votes + (mine ? 1 : 0);
        const pct = Math.round((votes / poll.eligibleVoters) * 100);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={mine}
            onClick={() => setVoted(mine ? null : o.id)}
            className={cn(
              "flex w-full flex-col gap-2 rounded-2xl border-2 bg-surface px-3.5 py-3 text-left",
              mine ? "border-primary" : "border-transparent",
            )}
          >
            <span className="flex justify-between text-[13px] font-semibold text-ink">
              <span>
                {o.label}
                {mine && " · seu voto"}
              </span>
              <span>{votes} votos</span>
            </span>
            <span aria-hidden className="block h-1 rounded-sm bg-primary/10">
              <span
                className="block h-1 rounded-sm bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none"
                style={{ width: `${pct}%` }}
              />
            </span>
          </button>
        );
      })}
    </GlassCard>
  );
}
