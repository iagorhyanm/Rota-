"use client";

import { ClipboardPaste, Mail } from "lucide-react";
import { useActionState, useState } from "react";
import { CopyField } from "@/components/trip/copy-field";
import { DarkCard } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { pasteEmail } from "@/server/actions/trips";

/** Caixa de reservas: endereço para encaminhar (se configurado) e "colar e-mail", lido pela Rota IA. */
export function InboxCard({ tripId, address, aiOn }: { tripId: string; address: string | null; aiOn: boolean }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(pasteEmail, undefined);
  return (
    <DarkCard as="section" aria-labelledby="inbox-title" className="flex flex-col gap-2.5 p-[18px]">
      <div className="flex items-center gap-2.5">
        <IconCircle tone="glass" size={32}>
          <Mail size={18} strokeWidth={1.8} />
        </IconCircle>
        <h2 id="inbox-title" className="text-[15px] font-semibold">
          Caixa de reservas
        </h2>
      </div>
      <p className="text-[13px] leading-[19px] text-on-dark-muted">
        {address ? "Encaminhe o e-mail de confirmação e o roteiro se monta sozinho." : "Cole o e-mail de confirmação e o roteiro se monta sozinho."}
      </p>
      {address && <CopyField value={address} />}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hit flex h-10 items-center justify-center gap-2 rounded-full bg-white/10 text-[13px] font-semibold text-white"
        >
          <ClipboardPaste size={16} strokeWidth={1.8} aria-hidden />
          Colar e-mail
        </button>
      ) : (
        <form action={action} className="flex flex-col gap-2">
          <input type="hidden" name="trip_id" value={tripId} />
          <label className="flex flex-col gap-1.5">
            <span className="sr-only">Texto do e-mail</span>
            <textarea
              name="email"
              required
              rows={6}
              placeholder="Cole aqui o texto do e-mail (assunto e corpo)"
              className="min-h-32 rounded-2xl bg-white/10 p-3 text-[13px] leading-5 text-white placeholder:text-on-dark-muted focus:outline-none focus:ring-2 focus:ring-mint"
            />
          </label>
          {!aiOn && <p className="text-xs text-on-dark-muted">A leitura automática precisa da Rota IA ligada (chave da Claude API no servidor).</p>}
          {state && (
            <p role={state.error ? "alert" : "status"} className="text-[13px] font-semibold text-on-dark-accent">
              {state.error ?? state.ok}
            </p>
          )}
          <button type="submit" disabled={pending || !aiOn} className="hit h-10 rounded-full bg-mint text-[13px] font-bold text-primary disabled:opacity-60">
            {pending ? "Lendo…" : "Ler reservas"}
          </button>
        </form>
      )}
    </DarkCard>
  );
}
