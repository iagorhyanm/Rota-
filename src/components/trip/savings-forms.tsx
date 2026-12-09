"use client";

import { useActionState, useRef, useTransition } from "react";
import { Field, FormMessage, Input } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Trip } from "@/lib/types";
import { addToSaved, updateSavings } from "@/server/actions/trips";

const cents = (n: number) => (n ? (n / 100).toFixed(2).replace(".", ",") : "");
const parse = (s: string) => {
  const raw = s.replace(/[^\d,.-]/g, "");
  const n = Number(raw.includes(",") ? raw.replace(/\./g, "").replace(",", ".") : raw);
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
};

export function QuickSave({ tripId }: { tripId: string }) {
  const [pending, start] = useTransition();
  const ref = useRef<HTMLInputElement>(null);
  return (
    <Card className="flex items-end gap-2 p-4">
      <Field label="Guardei agora (R$)">
        <Input ref={ref} inputMode="decimal" placeholder="0,00" />
      </Field>
      <Button
        size="lg"
        disabled={pending}
        onClick={() => {
          const v = parse(ref.current?.value ?? "");
          if (!v) return;
          start(async () => {
            await addToSaved(tripId, v);
            if (ref.current) ref.current.value = "";
          });
        }}
      >
        Somar
      </Button>
    </Card>
  );
}

export function SavingsPlanForm({ trip }: { trip: Trip }) {
  const [state, action, pending] = useActionState(updateSavings, undefined);
  const cur = trip.currency === "BRL" ? "R$" : trip.currency === "USD" ? "US$" : "€";
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="trip_id" value={trip.id} />
      <Card className="flex flex-col gap-3 p-4">
        <div className="flex gap-2">
          <Field label={`Custo estimado (${cur})`}>
            <Input name="estimated_cost" inputMode="decimal" defaultValue={cents(trip.estimated_cost)} />
          </Field>
          <Field label="Já guardado (R$)">
            <Input name="saved" inputMode="decimal" defaultValue={cents(trip.saved)} />
          </Field>
        </div>
        <div className="flex gap-2">
          <Field label="Guardar por mês (R$)">
            <Input name="monthly_saving" inputMode="decimal" defaultValue={cents(trip.monthly_saving)} />
          </Field>
          <Field label="Avisar se a moeda cair (%)">
            <Input name="fx_alert_pct" inputMode="decimal" defaultValue={String(trip.fx_alert_pct).replace(".", ",")} />
          </Field>
        </div>
      </Card>
      <FormMessage state={state} />
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Salvando…" : "Salvar plano"}</Button>
    </form>
  );
}
