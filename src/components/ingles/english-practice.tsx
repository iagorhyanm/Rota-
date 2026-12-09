"use client";

import { ChartNoAxesColumn, Keyboard, Mic, RefreshCw, Square, Volume2 } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { Card, DarkCard, GlassCard } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { SparkIcon } from "@/components/ui/spark-icon";
import { cn } from "@/lib/cn";
import { useBrowserSupports } from "@/lib/use-local-flag";
import type { SCENES } from "@/lib/english";
import { checkPhrase } from "@/server/actions/english";

type Scene = (typeof SCENES)[number];
type Shown = { said: string; better: string; tip: string; correct: boolean; example?: boolean };

// Web Speech API (Chrome/Safari). Sem suporte, a pessoa digita.
type Rec = { lang: string; interimResults: boolean; maxAlternatives: number; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null };
function makeRecognizer(): Rec | null {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const C = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return C ? new C() : null;
}

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.92;
  speechSynthesis.speak(u);
}

export function EnglishPractice({ scenes, progress }: { scenes: Scene[]; progress: { topic: string; correct: number; total: number } | null }) {
  const [current, setCurrent] = useState(scenes[0].id);
  const [promptIdx, setPromptIdx] = useState(0);
  const s = scenes.find((x) => x.id === current) ?? scenes[0];
  const prompt = s.prompts[promptIdx % s.prompts.length];
  const [shown, setShown] = useState<Shown>({ ...s.example, correct: false, example: true });
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, start] = useTransition();
  const rec = useRef<Rec | null>(null);
  const canListen = useBrowserSupports(() => "SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  function pickScene(id: string) {
    const sc = scenes.find((x) => x.id === id)!;
    setCurrent(id);
    setPromptIdx(0);
    setShown({ ...sc.example, correct: false, example: true });
    setError(null);
  }

  function submit(text: string) {
    setError(null);
    start(async () => {
      const r = await checkPhrase(s.id, prompt, text);
      if ("error" in r) setError(r.error);
      else setShown(r);
    });
  }

  function toggleMic() {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const r = makeRecognizer();
    if (!r) {
      setTyping(true);
      return;
    }
    r.lang = "en-US";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      const text = e.results[0]?.[0]?.transcript ?? "";
      if (text) submit(text);
    };
    r.onerror = (e) => setError(e.error === "not-allowed" ? "Permita o microfone para treinar falando." : "Não deu para ouvir. Tente de novo.");
    r.onend = () => setListening(false);
    rec.current = r;
    setListening(true);
    r.start();
  }

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Situações">
        {scenes.map((sc) => {
          const active = sc.id === current;
          return (
            <button
              key={sc.id}
              type="button"
              aria-pressed={active}
              onClick={() => pickScene(sc.id)}
              className={cn("hit h-9 rounded-[18px] border px-3.5 text-[13px] font-semibold", active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink")}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      <DarkCard as="section" aria-label="Situação" className="flex flex-col gap-1.5 px-[18px] py-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-on-dark-accent">Situação</span>
          {s.prompts.length > 1 && (
            <button type="button" onClick={() => { setPromptIdx((i) => i + 1); setError(null); }} aria-label="Outra frase" className="-my-2 -mr-2 flex size-10 items-center justify-center text-on-dark-muted">
              <RefreshCw size={16} strokeWidth={1.8} aria-hidden />
            </button>
          )}
        </div>
        <p className="text-[17px] leading-[23px] font-medium">{prompt}</p>
      </DarkCard>

      <div className="flex max-w-[310px] flex-col gap-1 self-end rounded-[20px_20px_6px_20px] border border-line bg-surface px-3.5 py-2.5">
        <span className="text-[11px] font-semibold text-muted">{shown.example ? "Exemplo: alguém disse" : "Você disse"}</span>
        <p className="text-sm leading-5" lang="en">{shown.said}</p>
      </div>

      <GlassCard className="flex max-w-[340px] flex-col gap-1.5 rounded-[20px_20px_20px_6px]! px-3.5 py-3" aria-live="polite">
        <div className="flex items-center gap-1.5">
          <IconCircle tone="white" size={22}>
            <SparkIcon size={14} />
          </IconCircle>
          <span className="text-xs font-bold text-success-text">{shown.correct ? "Perfeito! Do jeito que se fala:" : "Quase! Mais natural:"}</span>
          <button type="button" onClick={() => speak(shown.better)} aria-label="Ouvir a frase" className="-my-2 ml-auto flex size-10 items-center justify-center text-primary">
            <Volume2 size={18} strokeWidth={1.8} aria-hidden />
          </button>
        </div>
        <p className="text-[15px] leading-[21px] font-semibold" lang="en">{shown.better}</p>
        <p className="text-xs leading-[17px] text-tip">{shown.tip}</p>
      </GlassCard>

      {error && <p role="alert" className="text-[13px] font-semibold text-warn-text">{error}</p>}

      <Card className="flex items-center gap-3 px-3.5 py-3">
        <IconCircle tone="soft" size={36}>
          <ChartNoAxesColumn size={18} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex flex-col gap-0.5">
          {progress ? (
            <>
              <span className="text-xs font-semibold text-muted">Foco: {progress.topic}</span>
              <span className="text-sm font-semibold">{progress.correct} de {progress.total} frases certas</span>
            </>
          ) : (
            <>
              <span className="text-xs font-semibold text-muted">Progresso</span>
              <span className="text-sm font-semibold">Fale a primeira frase para começar</span>
            </>
          )}
        </span>
      </Card>

      {typing && (
        <form onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { submit(draft); setDraft(""); } }} className="flex gap-2">
          <label className="flex min-w-0 flex-1">
            <span className="sr-only">Escreva em inglês</span>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} lang="en" autoCapitalize="sentences" placeholder="Type it in English…" className="h-12 min-w-0 flex-1 rounded-3xl border border-line bg-surface px-[18px] text-sm placeholder:text-muted" />
          </label>
          <button type="submit" disabled={pending} className="hit h-12 rounded-full bg-primary px-5 text-[13px] font-semibold text-white">Corrigir</button>
        </form>
      )}

      <div className="flex items-center justify-center gap-4">
        <button type="button" onClick={() => setTyping((t) => !t)} aria-pressed={typing} aria-label="Digitar em vez de falar" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink">
          <Keyboard size={18} strokeWidth={1.8} aria-hidden />
        </button>
        <button
          type="button"
          onClick={toggleMic}
          disabled={pending}
          aria-label={listening ? "Parar de ouvir" : canListen ? "Falar" : "Falar (sem suporte: abre o teclado)"}
          aria-pressed={listening}
          className={cn("flex size-14 items-center justify-center rounded-full text-white shadow-fab", listening ? "bg-success" : "bg-primary", pending && "opacity-60")}
        >
          {listening ? <Square size={18} strokeWidth={2} aria-hidden /> : <Mic size={22} strokeWidth={1.8} aria-hidden />}
        </button>
        <span className="size-11" aria-hidden />
      </div>
      {pending && <p role="status" className="text-center text-xs text-muted">Corrigindo…</p>}
    </>
  );
}
