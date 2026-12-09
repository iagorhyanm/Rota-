"use client";

import { Link2, Share2 } from "lucide-react";
import { useState, useTransition } from "react";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { disableShare, enableShare } from "@/server/actions/trips";

/** Link do roteiro só para ver (sem login e sem valores), para mandar à família. */
export function ShareCard({ tripId, title, token }: { tripId: string; title: string; token: string | null }) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const url = token ? `/r/${token}` : null;

  async function send(link: string) {
    const text = `Roteiro da viagem "${title}": ${link}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: link });
        return;
      } catch {
        /* cancelou: cai no copiar */
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setMsg("Link copiado.");
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  }

  return (
    <Card as="section" aria-labelledby="share-title" className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2.5">
        <IconCircle tone="soft" size={36}>
          <Link2 size={18} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex flex-col">
          <h2 id="share-title" className="text-[15px] font-semibold">Link do roteiro</h2>
          <span className="text-xs text-muted">Quem receber vê os dias e o plano, sem login e sem valores.</span>
        </span>
      </div>
      {url ? (
        <>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => send(new URL(url, window.location.origin).toString())}
              className="hit flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-[13px] font-semibold text-white"
            >
              <Share2 size={16} strokeWidth={1.8} aria-hidden /> Enviar link
            </button>
            <a href={url} target="_blank" rel="noopener" className="hit flex h-11 items-center justify-center rounded-full border border-line px-4 text-[13px] font-semibold text-ink">
              Ver
            </a>
          </div>
          <button
            type="button"
            disabled={pending}
            onClick={() => start(async () => { await disableShare(tripId); setMsg("Link desligado: quem tinha não abre mais."); })}
            className="self-center text-xs font-semibold text-muted underline underline-offset-2"
          >
            Desligar o link
          </button>
        </>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => start(async () => { const t = await enableShare(tripId); setMsg(null); await send(`${window.location.origin}/r/${t}`); })}
          className="hit flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-[13px] font-semibold text-white disabled:opacity-60"
        >
          <Share2 size={16} strokeWidth={1.8} aria-hidden /> {pending ? "Criando…" : "Criar e enviar link"}
        </button>
      )}
      {msg && <p role="status" className="text-center text-xs font-semibold text-success-text">{msg}</p>}
    </Card>
  );
}
