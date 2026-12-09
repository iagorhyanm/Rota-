"use client";

import { Camera, Mic, Send, X } from "lucide-react";
import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, GlassCard } from "@/components/ui/card";
import type { AiMessageView } from "@/lib/types";
import { applyProposal, dismissProposal, sendToRota } from "@/server/actions/ai";

type Rec = { lang: string; interimResults: boolean; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

async function shrink(file: File): Promise<File> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bmp) return file;
  const s = Math.min(1, 1568 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s);
  c.height = Math.round(bmp.height * s);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
  return blob ? new File([blob], "foto.jpg", { type: "image/jpeg" }) : file;
}

/** Conversa com a Rota IA. A IA só PROPÕE: nada muda sem tocar em "Aplicar". */
export function AiChat({ tripId, messages, suggestions, aiOn }: { tripId: string; messages: AiMessageView[]; suggestions: string[]; aiOn: boolean }) {
  const [draft, setDraft] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [listening, setListening] = useState(false);
  const [optimistic, addOptimistic] = useOptimistic(messages, (cur, text: string) => [
    ...cur,
    { id: `tmp-${cur.length}`, role: "user" as const, content: text, proposal: null, action_status: null },
  ]);
  const fileRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [optimistic.length, pending]);

  function send(text: string) {
    const t = text.trim();
    if ((!t && !image) || pending) return;
    setError(null);
    const img = image;
    setDraft("");
    setImage(null);
    start(async () => {
      addOptimistic((img ? "📷 " : "") + (t || "O que diz esta foto?"));
      const f = new FormData();
      f.set("text", t);
      if (img) f.set("image", await shrink(img));
      const r = await sendToRota(tripId, f);
      if (r.error) {
        setError(r.error);
        setDraft(t);
      }
    });
  }

  function listen() {
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const C = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!C) {
      setError("Este navegador não reconhece voz. Digite a pergunta.");
      return;
    }
    const r = new C();
    r.lang = "pt-BR";
    r.interimResults = false;
    r.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript ?? "";
      if (t) send(t);
    };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    setListening(true);
    r.start();
  }

  return (
    <>
      {!aiOn && (
        <Card className="p-4 text-[13px] leading-5 text-muted">
          A Rota IA ainda não foi ligada neste servidor. Quem administra precisa adicionar a chave <b>ANTHROPIC_API_KEY</b> nas variáveis de ambiente.
        </Card>
      )}
      <ol className="flex flex-col gap-3" aria-label="Conversa" aria-live="polite">
        {optimistic.length === 0 && aiOn && (
          <li className="text-sm text-muted">Pergunte sobre o roteiro, o clima, quanto guardar ou peça para ajustar um dia.</li>
        )}
        {optimistic.map((m) =>
          m.role === "user" ? (
            <li key={m.id} className="max-w-[300px] self-end rounded-[20px_20px_6px_20px] bg-primary px-[15px] py-[11px] text-white">
              <span className="sr-only">Você: </span>
              <p className="text-sm leading-5 whitespace-pre-wrap">{m.content}</p>
            </li>
          ) : (
            <AssistantBubble key={m.id} m={m} />
          ),
        )}
        {pending && (
          <Card as="li" className="max-w-[360px] rounded-[20px_20px_20px_6px]! p-3.5">
            <span className="text-sm text-muted">Pensando…</span>
          </Card>
        )}
      </ol>
      {error && <p role="alert" className="text-[13px] font-semibold text-warn-text">{error}</p>}
      <div ref={endRef} />

      <p className="pt-1 text-xs font-semibold text-muted">Peça também</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button key={s} type="button" onClick={() => setDraft(s)} className="hit rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink">
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="fixed inset-x-0 bottom-[calc(100px+env(safe-area-inset-bottom))] z-30 mx-auto flex w-full max-w-[430px] flex-col gap-2 px-5"
      >
        {image && (
          <span className="flex items-center gap-2 self-start rounded-full border border-line bg-surface py-1 pr-1 pl-3 text-xs font-semibold">
            📷 {image.name.slice(0, 24)}
            <button type="button" aria-label="Remover foto" onClick={() => setImage(null)} className="flex size-8 items-center justify-center">
              <X size={14} strokeWidth={2} aria-hidden />
            </button>
          </span>
        )}
        <div className="flex items-center gap-2">
          <label className="flex min-w-0 flex-1">
            <span className="sr-only">Mensagem</span>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Pergunte à Rota…"
              enterKeyHint="send"
              maxLength={2000}
              className="h-12 min-w-0 flex-1 rounded-3xl border border-line bg-surface px-[18px] text-sm text-ink placeholder:text-muted"
            />
          </label>
          <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => setImage(e.target.files?.[0] ?? null)} />
          <button type="button" aria-label="Enviar foto" onClick={() => fileRef.current?.click()} className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink">
            <Camera size={20} strokeWidth={1.8} aria-hidden />
          </button>
          {draft.trim() || image ? (
            <button type="submit" aria-label="Enviar" disabled={pending} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <Send size={20} strokeWidth={1.8} aria-hidden />
            </button>
          ) : (
            <button type="button" aria-label={listening ? "Ouvindo" : "Falar"} aria-pressed={listening} onClick={listen} className={`flex size-12 shrink-0 items-center justify-center rounded-full text-white ${listening ? "bg-success" : "bg-primary"}`}>
              <Mic size={20} strokeWidth={1.8} aria-hidden />
            </button>
          )}
        </div>
      </form>
    </>
  );
}

function AssistantBubble({ m }: { m: AiMessageView }) {
  const [pending, start] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  const applied = m.action_status === "applied";
  const dismissed = m.action_status === "dismissed";
  const p = m.proposal;

  function share() {
    if (!p) return;
    const text = `Rota: ${p.summary}\n${p.preview.map((r) => `• ${r.label}: ${r.value}`).join("\n")}`;
    if (navigator.share) navigator.share({ text }).catch(() => {});
    else window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  return (
    <Card as="li" className="flex max-w-[360px] flex-col gap-2.5 rounded-[20px_20px_20px_6px]! p-3.5">
      <span className="sr-only">Rota IA: </span>
      <p className="text-sm leading-5 whitespace-pre-wrap">
        <RichText text={m.content} />
      </p>
      {p && (
        <>
          {p.preview.length > 0 && (
            <GlassCard as="dl" className="flex flex-col gap-2 rounded-2xl! px-3 py-2.5">
              {p.preview.map((row) => (
                <div key={row.label} className="flex justify-between gap-3 text-[13px]">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="text-right font-semibold">{row.value}</dd>
                </div>
              ))}
            </GlassCard>
          )}
          {p.caveat && <p className="text-xs leading-[17px] text-muted">{p.caveat}</p>}
          {err && <p role="alert" className="text-xs font-semibold text-warn-text">{err}</p>}
          {dismissed ? (
            <p className="text-xs text-muted">Proposta descartada.</p>
          ) : (
            <div className="flex gap-2">
              <Button
                block
                variant={applied ? "success" : "primary"}
                aria-pressed={applied}
                disabled={applied || pending}
                onClick={() =>
                  start(async () => {
                    const r = await applyProposal(m.id);
                    setErr(r.error ?? null);
                  })
                }
              >
                <span aria-live="polite">{applied ? "Roteiro atualizado" : pending ? "Aplicando…" : "Aplicar no roteiro"}</span>
              </Button>
              {applied ? (
                <Button block variant="secondary" onClick={share}>Avisar o grupo</Button>
              ) : (
                <Button block variant="secondary" disabled={pending} onClick={() => start(() => dismissProposal(m.id))}>Agora não</Button>
              )}
            </div>
          )}
        </>
      )}
    </Card>
  );
}

/** Mostra **negrito** das respostas da IA; o resto vai como texto puro (sem HTML vindo do modelo). */
function RichText({ text }: { text: string }) {
  const parts = text.replace(/^#{1,6}\s+/gm, "").split(/(\*\*[^*\n]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}
