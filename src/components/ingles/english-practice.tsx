"use client";

import { ChartNoAxesColumn, Mic } from "lucide-react";
import { SparkIcon } from "@/components/ui/spark-icon";
import { useState } from "react";
import { Card, DarkCard, GlassCard } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { cn } from "@/lib/cn";
import type { EnglishScene } from "@/lib/types";

/** Situações, frase dita × mais natural e progresso. Voz e IA de verdade entram na Fase 8. */
export function EnglishPractice({
  scenes,
  progress,
}: {
  scenes: EnglishScene[];
  progress: { topic: string; correct: number; total: number; tense: string };
}) {
  const [current, setCurrent] = useState(scenes[0].id);
  const s = scenes.find((x) => x.id === current) ?? scenes[0];

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Situações">
        {scenes.map((sc) => {
          const active = sc.id === current;
          return (
            <button
              key={sc.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCurrent(sc.id)}
              className={cn(
                "hit h-9 rounded-[18px] border px-3.5 text-[13px] font-semibold",
                active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink",
              )}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      <DarkCard as="section" aria-label="Situação" className="flex flex-col gap-1.5 px-[18px] py-4">
        <span className="text-xs font-semibold text-on-dark-accent">Situação</span>
        <p className="text-[17px] leading-[23px] font-medium">{s.prompt}</p>
      </DarkCard>

      <div className="flex max-w-[310px] flex-col gap-1 self-end rounded-[20px_20px_6px_20px] border border-line bg-surface px-3.5 py-2.5">
        <span className="text-[11px] font-semibold text-muted">Você disse</span>
        <p className="text-sm leading-5" lang="en">
          {s.said}
        </p>
      </div>

      <GlassCard className="flex max-w-[340px] flex-col gap-1.5 rounded-[20px_20px_20px_6px]! px-3.5 py-3">
        <div className="flex items-center gap-1.5">
          <IconCircle tone="white" size={22}>
            <SparkIcon size={14} />
          </IconCircle>
          <span className="text-xs font-bold text-success-text">Quase! Mais natural:</span>
        </div>
        <p className="text-[15px] leading-[21px] font-semibold" lang="en">
          {s.better}
        </p>
        <p className="text-xs leading-[17px] text-tip">{s.tip}</p>
      </GlassCard>

      <Card className="flex items-center gap-3 px-3.5 py-3">
        <IconCircle tone="soft" size={36}>
          <ChartNoAxesColumn size={18} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-muted">Foco: {progress.topic}</span>
          <span className="text-sm font-semibold">
            {progress.correct} de {progress.total} frases no {progress.tense} certas
          </span>
        </span>
      </Card>

      <div className="flex justify-center">
        <button
          type="button"
          aria-label="Falar"
          className="flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-fab"
        >
          <Mic size={22} strokeWidth={1.8} aria-hidden />
        </button>
      </div>
    </>
  );
}
