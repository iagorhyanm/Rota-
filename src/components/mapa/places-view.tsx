"use client";

import { ChevronDown, MapPinPlus, Sparkles, Trash2 } from "lucide-react";
import { useActionState, useState, useTransition } from "react";
import { Field, FormMessage, Input, Select } from "@/components/forms/fields";
import { MapView } from "@/components/map/map-view";
import { Button } from "@/components/ui/button";
import { Card, DarkCard, GlassCard } from "@/components/ui/card";
import { Chip, type ChipTone } from "@/components/ui/chip";
import { IconCircle } from "@/components/ui/icon-circle";
import { cn } from "@/lib/cn";
import type { Place, PlaceStatus } from "@/lib/types";
import { addPlace, addPlacesWithAi, deletePlace, setPlaceStatus } from "@/server/actions/places";

type Filter = "all" | PlaceStatus;

const KINDS: Record<Filter, { label: string; color: string; hex: string; chip?: ChipTone }> = {
  all: { label: "Todos", color: "var(--primary)", hex: "#0E2E28" },
  been: { label: "Já fui", color: "var(--success)", hex: "#1F9D6B", chip: "success" },
  planned: { label: "Planejado", color: "var(--plan)", hex: "#5B6BB5", chip: "plan" },
  dream: { label: "Sonho", color: "var(--dream)", hex: "#D9822B", chip: "dream" },
};
const NEXT: Record<PlaceStatus, PlaceStatus> = { dream: "planned", planned: "been", been: "dream" };

const flag = (code: string | null) =>
  code && /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : "🌍";

type Group = { key: string; country: string; code: string | null; places: Place[] };

function byCountry(places: Place[]): Group[] {
  const map = new Map<string, Group>();
  for (const p of places) {
    const key = p.country ?? "?";
    const g = map.get(key) ?? { key, country: p.country ?? "Sem país definido", code: p.country_code, places: [] };
    g.places.push(p);
    map.set(key, g);
  }
  return [...map.values()].sort((a, b) =>
    a.key === "?" ? 1 : b.key === "?" ? -1 : b.places.length - a.places.length || a.country.localeCompare(b.country, "pt-BR"),
  );
}

/** "Lisboa, Portugal" dentro do grupo Portugal vira só "Lisboa". */
function shortName(p: Place) {
  const parts = p.name.split(",").map((s) => s.trim());
  if (parts.length > 1 && p.country && parts[parts.length - 1].toLowerCase() === p.country.toLowerCase()) return parts.slice(0, -1).join(", ");
  return p.name;
}

/** Mapa pessoal: resumo, mapa, filtros, adicionar com a IA e lista agrupada por país. */
export function PlacesView({ places, aiOn }: { places: Place[]; aiOn: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = places.filter((p) => filter === "all" || p.status === filter);
  const groups = byCountry(shown);
  const points = shown
    .filter((p) => p.lat != null)
    .map((p) => ({ lat: p.lat!, lng: p.lng!, color: KINDS[p.status].hex, title: p.name, size: 18 }));

  const been = places.filter((p) => p.status === "been");
  const countriesBeen = new Set(been.map((p) => p.country).filter(Boolean)).size;
  const counts = (s: PlaceStatus) => places.filter((p) => p.status === s).length;

  return (
    <>
      <GlassCard className="grid grid-cols-3 divide-x divide-white/70 px-2 py-3.5">
        <Stat value={countriesBeen} label={countriesBeen === 1 ? "país visitado" : "países visitados"} />
        <Stat value={been.length} label={been.length === 1 ? "lugar onde foi" : "lugares onde foi"} />
        <Stat value={counts("planned") + counts("dream")} label="na lista" />
      </GlassCard>

      <MapView className="h-[230px] rounded-card border border-white" points={points} label="Mapa dos seus lugares" maxZoom={4} padding={36} />

      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5" role="group" aria-label="Filtrar lugares">
        {(Object.keys(KINDS) as Filter[]).map((k) => {
          const active = k === filter;
          const n = k === "all" ? places.length : counts(k);
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(k)}
              className={cn(
                "hit flex h-9 shrink-0 items-center gap-1.5 rounded-[18px] border px-3 text-xs font-semibold",
                active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink",
              )}
            >
              <span aria-hidden className="size-2 rounded-full" style={{ background: active && k === "all" ? "var(--mint)" : KINDS[k].color }} />
              {KINDS[k].label}
              <span className={cn("tabular-nums", active ? "text-white/70" : "text-muted")}>{n}</span>
            </button>
          );
        })}
      </div>

      <AddPlaces aiOn={aiOn} />

      <div className="flex flex-col gap-3" aria-live="polite">
        {groups.map((g) => (
          <CountryCard key={g.key} group={g} />
        ))}
        {groups.length === 0 && (
          <Card className="px-4 py-5 text-center text-sm text-muted">
            {places.length ? "Nenhum lugar com esse filtro." : "Seu mapa está vazio. Conte acima onde você já foi."}
          </Card>
        )}
      </div>
    </>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-1 text-center">
      <span className="text-[26px] leading-8 font-semibold tabular-nums text-primary">{value}</span>
      <span className="text-[11px] leading-[14px] font-semibold text-muted">{label}</span>
    </div>
  );
}

function CountryCard({ group: g }: { group: Group }) {
  const [open, setOpen] = useState(true);
  const been = g.places.filter((p) => p.status === "been").length;
  return (
    <Card as="section" className="overflow-hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center gap-3 px-3.5 py-3 text-left active:scale-100!">
        <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-screen text-[22px] leading-none">
          {flag(g.code)}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[15px] font-semibold">{g.country}</span>
          <span className="text-xs text-muted">
            {g.places.length} {g.places.length === 1 ? "lugar" : "lugares"}
            {been > 0 && been < g.places.length ? ` · ${been} visitado${been > 1 ? "s" : ""}` : been === g.places.length ? " · já foi" : ""}
          </span>
        </span>
        <ChevronDown size={18} strokeWidth={1.8} aria-hidden className={cn("shrink-0 text-muted transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="border-t border-line px-3.5">
          {g.places.map((p, i) => (
            <PlaceRow key={p.id} place={p} last={i === g.places.length - 1} />
          ))}
        </ul>
      )}
    </Card>
  );
}

/** Uma linha: tocar no chip muda o status; a lixeira pede confirmação na própria linha. */
function PlaceRow({ place: p, last }: { place: Place; last: boolean }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();
  return (
    <li className={cn("flex min-h-14 items-center justify-between gap-2 py-2", !last && "border-b border-line", pending && "opacity-50")}>
      <span className="flex min-w-0 items-center gap-2.5">
        <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: KINDS[p.status].color }} />
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-sm font-semibold">{shortName(p)}</span>
          {p.note && <span className="truncate text-xs text-muted">{p.note}</span>}
        </span>
      </span>
      {confirming ? (
        <span className="flex shrink-0 items-center gap-1.5">
          <button type="button" onClick={() => setConfirming(false)} className="h-9 rounded-full border border-line px-3 text-xs font-semibold text-ink">
            Cancelar
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => start(() => deletePlace(p.id))}
            className="h-9 rounded-full bg-warn-text px-3 text-xs font-semibold text-white"
          >
            {pending ? "Apagando…" : "Apagar"}
          </button>
        </span>
      ) : (
        <span className="flex shrink-0 items-center">
          <button type="button" onClick={() => start(() => setPlaceStatus(p.id, NEXT[p.status]))} aria-label={`${KINDS[p.status].label}. Tocar muda para ${KINDS[NEXT[p.status]].label}`}>
            <Chip tone={KINDS[p.status].chip}>{KINDS[p.status].label}</Chip>
          </button>
          <button type="button" aria-label={`Apagar ${p.name}`} onClick={() => setConfirming(true)} className="-mr-2 flex size-11 items-center justify-center text-muted">
            <Trash2 size={18} strokeWidth={1.8} aria-hidden />
          </button>
        </span>
      )}
    </li>
  );
}

/** Contar com as próprias palavras (a IA separa os lugares) ou adicionar um lugar só. */
function AddPlaces({ aiOn }: { aiOn: boolean }) {
  const [manual, setManual] = useState(!aiOn);
  const [aiState, aiAction, aiPending] = useActionState(addPlacesWithAi, undefined);
  const [state, action, pending] = useActionState(addPlace, undefined);

  if (manual)
    return (
      <Card as="form" action={action} className="flex flex-col gap-3 p-4">
        <Field label="Lugar">
          <Input name="name" required maxLength={160} placeholder="Ex.: Lisboa, Portugal" />
        </Field>
        <div className="flex gap-2">
          <Field label="Status">
            <Select name="status" defaultValue="been">
              <option value="been">Já fui</option>
              <option value="planned">Planejado</option>
              <option value="dream">Sonho</option>
            </Select>
          </Field>
          <Field label="Nota">
            <Input name="note" maxLength={200} placeholder="Ex.: 2019, lua de mel" />
          </Field>
        </div>
        <FormMessage state={state} />
        <div className="flex gap-2">
          <Button type="submit" block disabled={pending}>{pending ? "Procurando…" : "Adicionar"}</Button>
          {aiOn && <Button variant="secondary" block onClick={() => setManual(false)}>Usar a IA</Button>}
        </div>
      </Card>
    );

  return (
    <DarkCard as="form" action={aiAction} className="flex flex-col gap-2.5 p-[18px]">
      <div className="flex items-center gap-2.5">
        <IconCircle tone="glass" size={32}>
          <Sparkles size={18} strokeWidth={1.8} />
        </IconCircle>
        <h2 className="text-[15px] font-semibold">Conte onde você já foi</h2>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] leading-[19px] text-on-dark-muted">
          Escreva do seu jeito. A Rota separa cada lugar, acha no mapa e agrupa por país.
        </span>
        <textarea
          name="text"
          required
          rows={3}
          maxLength={3000}
          placeholder="Ex.: Fui pra Lisboa e Porto em 2019, Buenos Aires na lua de mel. Quero ir pro Japão."
          className="min-h-24 rounded-2xl bg-white/10 p-3 text-[13px] leading-5 text-white placeholder:text-on-dark-muted focus:outline-none focus:ring-2 focus:ring-mint"
        />
      </label>
      {aiState && (
        <p role={aiState.error ? "alert" : "status"} className="text-[13px] font-semibold text-on-dark-accent">
          {aiState.error ?? aiState.ok}
        </p>
      )}
      <button type="submit" disabled={aiPending} className="hit h-11 rounded-full bg-mint text-[13px] font-bold text-primary disabled:opacity-60">
        {aiPending ? "Procurando no mapa…" : "Adicionar com a IA"}
      </button>
      <button type="button" onClick={() => setManual(true)} className="hit flex h-10 items-center justify-center gap-1.5 text-[13px] font-semibold text-on-dark-muted">
        <MapPinPlus size={16} strokeWidth={1.8} aria-hidden /> Adicionar um lugar só
      </button>
    </DarkCard>
  );
}
