"use client";

import { Plus, Trash2 } from "lucide-react";
import { useActionState, useOptimistic, useRef, useTransition } from "react";
import { Field, FormMessage, Input, Select } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { ChecklistItem } from "@/lib/types";
import { addBooking, addChecklistItem, deleteChecklistItem, toggleChecklistItem } from "@/server/actions/trips";

/** "Adicionar reserva" recolhido num <details>. */
export function AddBookingForm({ tripId, days }: { tripId: string; days: { number: number; label: string }[] }) {
  const [state, action, pending] = useActionState(addBooking, undefined);
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group rounded-card border border-line bg-surface">
      <summary className="hit flex h-12 cursor-pointer list-none items-center gap-2 px-4 text-[13px] font-semibold text-ink">
        <Plus size={18} strokeWidth={1.8} aria-hidden />
        Adicionar reserva
      </summary>
      <form
        action={async (f) => {
          await action(f);
        }}
        className="flex flex-col gap-3 border-t border-line p-4"
      >
        <input type="hidden" name="trip_id" value={tripId} />
        <Field label="O que é">
          <Input name="title" required placeholder="Ex.: Hotel em Manhattan" maxLength={160} />
        </Field>
        <div className="flex gap-2">
          <Field label="Tipo">
            <Select name="type" defaultValue="other">
              <option value="flight">Voo</option>
              <option value="vehicle">Carro/motorhome</option>
              <option value="lodging">Hospedagem</option>
              <option value="camping">Camping</option>
              <option value="ticket">Ingresso</option>
              <option value="other">Outro</option>
            </Select>
          </Field>
          <Field label="Dia">
            <Select name="day_number" defaultValue="">
              <option value="">Sem dia</option>
              {days.map((d) => (
                <option key={d.number} value={d.number}>{d.label}</option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Detalhe">
          <Input name="note" placeholder="Ex.: 5 noites" maxLength={255} />
        </Field>
        <div className="flex gap-2">
          <Field label="Código">
            <Input name="code" maxLength={80} autoCapitalize="characters" />
          </Field>
          <Field label="Situação">
            <Select name="status" defaultValue="to_book">
              <option value="to_book">A reservar</option>
              <option value="confirmed">Confirmado</option>
            </Select>
          </Field>
        </div>
        <FormMessage state={state} />
        <Button type="submit" size="lg" disabled={pending}>{pending ? "Salvando…" : "Adicionar"}</Button>
      </form>
    </details>
  );
}

export function Checklist({ tripId, items }: { tripId: string; items: ChecklistItem[] }) {
  const [, start] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(items, (cur, upd: { id: string; done?: boolean; remove?: boolean }) =>
    upd.remove ? cur.filter((i) => i.id !== upd.id) : cur.map((i) => (i.id === upd.id ? { ...i, done: (upd.done ? 1 : 0) as 0 | 1 } : i)),
  );
  const [, addAction, adding] = useActionState(addChecklistItem, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Card className="flex flex-col px-3 py-1">
      <ul className="divide-y divide-line">
        {optimistic.map((i) => (
          <li key={i.id} className="flex items-center gap-2 py-1">
            <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 px-1">
              <input
                type="checkbox"
                checked={!!i.done}
                onChange={(e) => {
                  const done = e.target.checked;
                  start(async () => {
                    setOptimistic({ id: i.id, done });
                    await toggleChecklistItem(tripId, i.id, done);
                  });
                }}
                className="size-5 accent-[var(--primary)]"
              />
              <span className={cn("text-sm", i.done ? "text-muted line-through" : "font-medium")}>{i.text}</span>
            </label>
            <button
              type="button"
              aria-label={`Remover ${i.text}`}
              onClick={() => start(async () => { setOptimistic({ id: i.id, remove: true }); await deleteChecklistItem(tripId, i.id); })}
              className="flex size-11 items-center justify-center text-muted"
            >
              <Trash2 size={16} strokeWidth={1.8} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <form
        ref={formRef}
        action={async (f) => {
          await addAction(f);
          formRef.current?.reset();
        }}
        className={cn("flex items-center gap-2 py-2", optimistic.length > 0 && "border-t border-line")}
      >
        <input type="hidden" name="trip_id" value={tripId} />
        <label className="flex min-w-0 flex-1">
          <span className="sr-only">Novo item</span>
          <input name="text" placeholder="Adicionar item (ex.: passaporte)" maxLength={200} className="h-11 min-w-0 flex-1 bg-transparent px-1 text-sm placeholder:text-faint focus:outline-none" />
        </label>
        <Button type="submit" variant="secondary" disabled={adding}>Adicionar</Button>
      </form>
    </Card>
  );
}
