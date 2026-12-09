"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Chip, type ChipTone } from "@/components/ui/chip";
import { cn } from "@/lib/cn";
import type { Place, PlaceStatus } from "@/lib/types";

type Filter = "all" | PlaceStatus;

const KINDS: Record<Filter, { label: string; color: string; chip?: ChipTone }> = {
  all: { label: "Todos", color: "var(--primary)" },
  been: { label: "Já fui", color: "var(--success)", chip: "success" },
  planned: { label: "Planejado", color: "var(--plan)", chip: "plan" },
  dream: { label: "Sonho", color: "var(--dream)", chip: "dream" },
};

type Pin = { status: PlaceStatus; x: number; y: number; label?: string };

/**
 * Mapa pessoal com filtros. O mapa aqui é o desenho da referência;
 * na Fase 6 ele passa a ser MapLibre com os lugares em coordenadas reais.
 */
export function PlacesView({ places, extraPins }: { places: Place[]; extraPins: Pin[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = places.filter((p) => filter === "all" || p.status === filter);
  const pins: Pin[] = [
    ...places.filter((p) => p.pin).map((p) => ({ status: p.status, ...p.pin! })),
    ...extraPins,
  ].filter((p) => filter === "all" || p.status === filter);

  return (
    <>
      <div className="relative h-[230px] overflow-hidden rounded-card border border-white bg-[#DDEBE6]" role="img" aria-label="Mapa dos seus lugares">
        <div className="absolute top-0 left-1/2 h-[230px] w-[350px] -translate-x-1/2">
          <svg width="350" height="230" viewBox="0 0 350 250" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0">
            <g fill="#F4F8F6">
              <path d="M40 30 C70 10 140 20 150 50 C160 80 120 95 110 115 C100 130 80 120 70 100 C55 80 30 60 40 30 Z" />
              <path d="M115 130 C140 125 165 140 160 170 C155 200 140 230 128 235 C118 220 112 190 108 165 C105 148 105 135 115 130 Z" />
              <path d="M215 40 C240 25 280 30 285 55 C288 75 260 80 240 78 C222 76 205 60 215 40 Z" />
              <path d="M225 95 C255 88 280 105 275 140 C270 170 250 195 238 190 C226 180 222 150 218 125 C215 108 215 98 225 95 Z" />
            </g>
          </svg>
          {pins.map((p, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute size-[18px] rounded-full border-2 border-white shadow-[0_2px_6px_rgba(12,31,27,0.2)]"
              style={{ left: p.x, top: p.y, background: KINDS[p.status].color }}
            />
          ))}
          {pins
            .filter((p) => p.label)
            .map((p) => (
              <span
                key={p.label}
                aria-hidden
                className="absolute rounded-full bg-surface px-2 py-[3px] text-[11px] font-semibold"
                style={{ left: p.x + 18, top: p.y + 6 }}
              >
                {p.label}
              </span>
            ))}
        </div>
      </div>

      <div className="flex gap-1.5" role="group" aria-label="Filtrar lugares">
        {(Object.keys(KINDS) as Filter[]).map((k) => {
          const active = k === filter;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(k)}
              className={cn(
                "hit flex h-9 items-center gap-1.5 rounded-[18px] border px-2.5 text-xs font-semibold",
                active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink",
              )}
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: active && k === "all" ? "var(--mint)" : KINDS[k].color }}
              />
              {KINDS[k].label}
            </button>
          );
        })}
      </div>

      <Card as="ul" className="px-3.5 py-1" aria-live="polite">
        {shown.map((p, i) => (
          <li
            key={p.id}
            className={cn("flex items-center justify-between py-[11px]", i < shown.length - 1 && "border-b border-line")}
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold">{p.name}</span>
              <span className="text-xs text-muted">{p.note}</span>
            </span>
            <Chip tone={KINDS[p.status].chip}>{KINDS[p.status].label}</Chip>
          </li>
        ))}
        {shown.length === 0 && <li className="py-3 text-sm text-muted">Nenhum lugar aqui ainda.</li>}
      </Card>
    </>
  );
}
