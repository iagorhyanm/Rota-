"use client";

import { Plus, Trash2 } from "lucide-react";
import { useActionState, useState, useTransition } from "react";
import { Field, FormMessage, Input, Select } from "@/components/forms/fields";
import { MapView } from "@/components/map/map-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, type ChipTone } from "@/components/ui/chip";
import { cn } from "@/lib/cn";
import type { Place, PlaceStatus } from "@/lib/types";
import { addPlace, deletePlace, setPlaceStatus } from "@/server/actions/places";

type Filter = "all" | PlaceStatus;

const KINDS: Record<Filter, { label: string; color: string; hex: string; chip?: ChipTone }> = {
  all: { label: "Todos", color: "var(--primary)", hex: "#0E2E28" },
  been: { label: "Já fui", color: "var(--success)", hex: "#1F9D6B", chip: "success" },
  planned: { label: "Planejado", color: "var(--plan)", hex: "#5B6BB5", chip: "plan" },
  dream: { label: "Sonho", color: "var(--dream)", hex: "#D9822B", chip: "dream" },
};
const NEXT: Record<PlaceStatus, PlaceStatus> = { dream: "planned", planned: "been", been: "dream" };

/** Mapa pessoal (MapLibre) com filtros e lista. Tocar no chip muda o status. */
export function PlacesView({ places }: { places: Place[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [adding, setAdding] = useState(false);
  const [, start] = useTransition();
  const [state, action, pending] = useActionState(addPlace, undefined);
  const shown = places.filter((p) => filter === "all" || p.status === filter);
  const points = shown
    .filter((p) => p.lat != null)
    .map((p) => ({ lat: p.lat!, lng: p.lng!, color: KINDS[p.status].hex, title: p.name, size: 18 }));

  return (
    <>
      <MapView className="h-[230px] rounded-card border border-white" points={points} label="Mapa dos seus lugares" maxZoom={4} padding={36} />

      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5" role="group" aria-label="Filtrar lugares">
        {(Object.keys(KINDS) as Filter[]).map((k) => {
          const active = k === filter;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(k)}
              className={cn(
                "hit flex h-9 shrink-0 items-center gap-1.5 rounded-[18px] border px-2.5 text-xs font-semibold",
                active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink",
              )}
            >
              <span aria-hidden className="size-2 rounded-full" style={{ background: active && k === "all" ? "var(--mint)" : KINDS[k].color }} />
              {KINDS[k].label}
            </button>
          );
        })}
      </div>

      <Card as="ul" className="px-3.5 py-1" aria-live="polite">
        {shown.map((p, i) => (
          <li key={p.id} className={cn("flex items-center justify-between gap-2 py-[11px]", i < shown.length - 1 && "border-b border-line")}>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-sm font-semibold">{p.name}</span>
              {p.note && <span className="text-xs text-muted">{p.note}</span>}
            </span>
            <span className="flex items-center gap-1">
              <button type="button" onClick={() => start(() => setPlaceStatus(p.id, NEXT[p.status]))} aria-label={`${KINDS[p.status].label}. Tocar muda para ${KINDS[NEXT[p.status]].label}`}>
                <Chip tone={KINDS[p.status].chip}>{KINDS[p.status].label}</Chip>
              </button>
              {!p.trip_id && (
                <button type="button" aria-label={`Remover ${p.name}`} onClick={() => confirm(`Remover ${p.name}?`) && start(() => deletePlace(p.id))} className="flex size-9 items-center justify-center text-faint">
                  <Trash2 size={14} strokeWidth={1.8} aria-hidden />
                </button>
              )}
            </span>
          </li>
        ))}
        {shown.length === 0 && <li className="py-3 text-sm text-muted">Nenhum lugar aqui ainda.</li>}
      </Card>

      {adding ? (
        <Card as="form" action={action} className="flex flex-col gap-3 p-4">
          <Field label="Lugar">
            <Input name="name" required maxLength={160} placeholder="Ex.: Patagônia, Chile" />
          </Field>
          <div className="flex gap-2">
            <Field label="Status">
              <Select name="status" defaultValue="dream">
                <option value="been">Já fui</option>
                <option value="planned">Planejado</option>
                <option value="dream">Sonho</option>
              </Select>
            </Field>
            <Field label="Nota">
              <Input name="note" maxLength={200} placeholder="Ex.: algum inverno" />
            </Field>
          </div>
          <FormMessage state={state} />
          <div className="flex gap-2">
            <Button type="submit" block disabled={pending}>{pending ? "Procurando…" : "Adicionar"}</Button>
            <Button variant="secondary" block onClick={() => setAdding(false)}>Fechar</Button>
          </div>
        </Card>
      ) : (
        <button type="button" onClick={() => setAdding(true)} className="hit flex h-11 items-center justify-center gap-2 rounded-full border border-dashed border-line text-[13px] font-semibold text-muted">
          <Plus size={16} strokeWidth={1.8} aria-hidden /> Adicionar lugar
        </button>
      )}
    </>
  );
}
