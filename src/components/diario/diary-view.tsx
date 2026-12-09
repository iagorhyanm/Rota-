"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { SectionHeader } from "@/components/ui/page";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import type { DiaryDay } from "@/lib/types";

const GRID_SLOTS = 6;
const TIMELINE = ["#C99A6E", "#9DB39A", "#D9BE93", "#8FA7B8", "#B98463", "#C8D6CF"];

/** Fotos por dia e lugar + gerador do rascunho de vídeo. Upload real na Fase 7. */
export function DiaryView({ days, initialDay, totalDays }: { days: DiaryDay[]; initialDay: number; totalDays: number }) {
  const [selected, setSelected] = useState(initialDay);
  const [draftReady, setDraftReady] = useState(false);
  const day = days.find((d) => d.dayNumber === selected) ?? days[0];

  const total = day.photos + day.videos;
  const visible = day.swatches.slice(0, total > GRID_SLOTS ? GRID_SLOTS - 1 : GRID_SLOTS);
  const hidden = total - visible.length;
  const daysWithMedia = days.filter((d) => d.photos + d.videos > 0).length;

  return (
    <>
      <div className="flex gap-1.5" role="group" aria-label="Dias">
        {days.map((d) => {
          const active = d.dayNumber === selected;
          return (
            <button
              key={d.dayNumber}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(d.dayNumber)}
              className={cn(
                "hit h-[34px] flex-1 rounded-[17px] text-xs font-semibold",
                active ? "bg-primary text-white" : "border border-line bg-surface text-muted",
              )}
            >
              Dia {d.dayNumber}
            </button>
          );
        })}
      </div>

      <SectionHeader
        title={day.place}
        aside={
          total > 0
            ? `${plural(day.photos, "foto", "fotos")} · ${plural(day.videos, "vídeo", "vídeos")} · de ${plural(day.people, "pessoa", "pessoas")}`
            : "nada ainda"
        }
      />

      {total > 0 ? (
        <ul className="grid grid-cols-3 gap-1.5" aria-label={`Fotos de ${day.place}`}>
          {visible.map((sw, i) => (
            <li key={i} className="relative h-[100px] rounded-2xl" style={{ background: sw.color }}>
              <span className="sr-only">{sw.video ? "Vídeo" : "Foto"}</span>
              {sw.video && (
                <span
                  aria-hidden
                  className="absolute bottom-2 left-2 flex size-[26px] items-center justify-center rounded-full bg-white/85 text-primary"
                >
                  <Play size={12} strokeWidth={1.8} />
                </span>
              )}
            </li>
          ))}
          {hidden > 0 && (
            <li className="flex h-[100px] items-center justify-center rounded-2xl bg-primary text-[15px] font-semibold text-white">
              <span aria-hidden>+{hidden}</span>
              <span className="sr-only">e mais {hidden}</span>
            </li>
          )}
        </ul>
      ) : (
        <Card className="p-4 text-sm text-muted">As fotos deste dia aparecem aqui assim que alguém do grupo enviar.</Card>
      )}

      <Card as="section" aria-labelledby="video-title" className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <h2 id="video-title" className="text-sm font-semibold">
            Vídeo da viagem
          </h2>
          <span className="text-xs font-semibold text-success-text" aria-live="polite">
            {draftReady ? "Rascunho pronto · 1:02" : `${daysWithMedia} de ${totalDays} dias`}
          </span>
        </div>
        <div className="flex gap-[3px]" aria-hidden>
          {Array.from({ length: totalDays }, (_, i) => (
            <span
              key={i}
              className="h-[30px] flex-1 rounded-md"
              style={{ background: i < daysWithMedia ? TIMELINE[i % TIMELINE.length] : "var(--line)" }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="success">Um corte por dia</Chip>
          <Chip tone="success">Legendas no seu estilo</Chip>
          <Chip tone="success">Mapa animado da rota</Chip>
        </div>
        <div className="flex gap-2">
          <Button size="lg" block onClick={() => setDraftReady(true)}>
            {draftReady ? "Ver rascunho" : "Gerar rascunho"}
          </Button>
          <Button size="lg" variant="secondary" block>
            Abrir no DaVinci
          </Button>
        </div>
      </Card>
    </>
  );
}
