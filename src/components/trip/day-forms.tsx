"use client";

import { Trash2 } from "lucide-react";
import { useActionState, useTransition } from "react";
import { Field, FormMessage, Input, Select, TextArea } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Day, Poi } from "@/lib/types";
import { addPoi, deletePoi, updateDay } from "@/server/actions/trips";

export function DayForm({ day, road }: { day: Day; road: boolean }) {
  const [state, action, pending] = useActionState(updateDay, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="trip_id" value={day.trip_id} />
      <input type="hidden" name="number" value={day.number} />
      <Card className="flex flex-col gap-3 p-4">
        <div className="flex gap-2">
          <Field label="Sai de">
            <Input name="origin" required defaultValue={day.origin} maxLength={120} />
          </Field>
          <Field label="Chega em">
            <Input name="destination" required defaultValue={day.destination} maxLength={120} />
          </Field>
        </div>
        {road && (
          <Field label="Limite de direção do grupo (horas)">
            <Input name="drive_limit_hours" inputMode="decimal" defaultValue={day.drive_limit_minutes ? String(day.drive_limit_minutes / 60).replace(".", ",") : ""} />
          </Field>
        )}
        <Field label="Plano do dia" hint="Uma linha por item. Aparece na visão simples pros pais.">
          <TextArea name="plan" rows={4} defaultValue={day.plan ?? ""} maxLength={2000} placeholder={"Saída às 9h.\nAlmoço na estrada."} />
        </Field>
        <Field label="Lembrete">
          <Input name="reminder" defaultValue={day.reminder ?? ""} maxLength={200} placeholder="Ex.: Levar casaco: à noite esfria." />
        </Field>
        {road && (
          <label className="flex min-h-11 items-center gap-2 text-[13px] text-muted">
            <input type="checkbox" name="recompute" className="size-5 accent-[var(--primary)]" />
            Recalcular rota, tempo e postos
          </label>
        )}
      </Card>
      <FormMessage state={state} />
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Salvando…" : "Salvar dia"}</Button>
    </form>
  );
}

const TYPE_LABEL = { fuel: "Posto", camping: "Camping", water: "Água/despejo", attraction: "Atração" } as const;

export function PoiEditor({ tripId, dayNumber, pois }: { tripId: string; dayNumber: number; pois: Poi[] }) {
  const [state, action, pending] = useActionState(addPoi, undefined);
  const [, start] = useTransition();
  return (
    <div className="flex flex-col gap-3">
      {pois.length > 0 && (
        <Card as="ul" className="divide-y divide-line px-3">
          {pois.map((p) => (
            <li key={p.id} className="flex items-center gap-2 py-2">
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 px-1">
                <span className="text-sm font-semibold">{p.name}</span>
                <span className="text-xs text-muted">{TYPE_LABEL[p.type]}{p.note ? ` · ${p.note}` : ""}{p.source === "osm" ? " · automático" : ""}</span>
              </span>
              <button type="button" aria-label={`Remover ${p.name}`} onClick={() => start(() => deletePoi(tripId, p.id))} className="flex size-11 items-center justify-center text-muted">
                <Trash2 size={16} strokeWidth={1.8} aria-hidden />
              </button>
            </li>
          ))}
        </Card>
      )}
      <form action={action} className="flex flex-col gap-3">
        <input type="hidden" name="trip_id" value={tripId} />
        <input type="hidden" name="day_number" value={dayNumber} />
        <Card className="flex flex-col gap-3 p-4">
          <div className="flex gap-2">
            <Field label="Ponto">
              <Input name="name" required maxLength={160} placeholder="Nome ou endereço" />
            </Field>
            <Field label="Tipo">
              <Select name="type" defaultValue="attraction">
                {Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Detalhe">
            <Input name="note" maxLength={255} placeholder="Ex.: check-in a partir das 14h" />
          </Field>
        </Card>
        <FormMessage state={state} />
        <Button type="submit" variant="secondary" size="lg" disabled={pending}>{pending ? "Adicionando…" : "Adicionar ponto"}</Button>
      </form>
    </div>
  );
}
