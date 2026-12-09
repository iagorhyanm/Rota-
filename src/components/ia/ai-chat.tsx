"use client";

import { Camera, Mic } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, GlassCard } from "@/components/ui/card";
import type { AiMessage } from "@/lib/types";

/**
 * Conversa com a Rota IA. A IA só PROPÕE: nada muda sem tocar em "Aplicar".
 * Na Fase 4 as mensagens vêm do route handler com a Claude API (tool use).
 */
export function AiChat({ messages, suggestions }: { messages: AiMessage[]; suggestions: string[] }) {
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState("");

  return (
    <>
      <ol className="flex flex-col gap-3" aria-label="Conversa">
        {messages.map((m) =>
          m.role === "user" ? (
            <li
              key={m.id}
              className="max-w-[300px] self-end rounded-[20px_20px_6px_20px] bg-primary px-[15px] py-[11px] text-white"
            >
              <span className="sr-only">Você: </span>
              <p className="text-sm leading-5">{m.content}</p>
            </li>
          ) : (
            <Card as="li" key={m.id} className="flex max-w-[360px] flex-col gap-2.5 rounded-[20px_20px_20px_6px]! p-3.5">
              <span className="sr-only">Rota IA: </span>
              <p className="text-sm leading-5">{m.content}</p>
              {m.action && (
                <>
                  <GlassCard as="dl" className="flex flex-col gap-2 rounded-2xl! px-3 py-2.5">
                    {m.action.preview.map((row) => (
                      <div key={row.label} className="flex justify-between text-[13px]">
                        <dt className="text-muted">{row.label}</dt>
                        <dd className="font-semibold">{row.value}</dd>
                      </div>
                    ))}
                  </GlassCard>
                  {m.caveat && <p className="text-xs leading-[17px] text-muted">{m.caveat}</p>}
                  <div className="flex gap-2">
                    <Button
                      block
                      variant={applied[m.id] ? "success" : "primary"}
                      aria-pressed={!!applied[m.id]}
                      onClick={() => setApplied((a) => ({ ...a, [m.id]: true }))}
                    >
                      <span aria-live="polite">{applied[m.id] ? "Roteiro atualizado" : "Aplicar no roteiro"}</span>
                    </Button>
                    <Button block variant="secondary">
                      Avisar o grupo
                    </Button>
                  </div>
                </>
              )}
            </Card>
          ),
        )}
      </ol>

      <p className="pt-1 text-xs font-semibold text-muted">Peça também</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setDraft(s)}
            className="hit rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="fixed inset-x-0 bottom-[calc(100px+env(safe-area-inset-bottom))] z-30 mx-auto flex w-full max-w-[430px] items-center gap-2 px-5"
      >
        <label className="flex min-w-0 flex-1">
          <span className="sr-only">Mensagem</span>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Pergunte à Rota…"
            enterKeyHint="send"
            className="h-12 min-w-0 flex-1 rounded-3xl border border-line bg-surface px-[18px] text-sm text-ink placeholder:text-muted"
          />
        </label>
        <button
          type="button"
          aria-label="Enviar foto"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink"
        >
          <Camera size={20} strokeWidth={1.8} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Falar"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white"
        >
          <Mic size={20} strokeWidth={1.8} aria-hidden />
        </button>
      </form>
    </>
  );
}
