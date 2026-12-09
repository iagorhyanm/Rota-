"use client";

import { Cloud, ImagePlus, Play, RefreshCw, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, GlassCard } from "@/components/ui/card";
import { Chip, Dot } from "@/components/ui/chip";
import { IconCircle } from "@/components/ui/icon-circle";
import { SectionHeader } from "@/components/ui/page";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import { buildDraft, formatDuration, type DraftClip } from "@/lib/video-draft";
import { syncICloud } from "@/server/actions/diary";
import { prepareVideo, preparePhoto, uploadOne } from "./uploader";

export type DiaryMedia = {
  id: string;
  kind: "photo" | "video";
  day_number: number | null;
  taken_at: string | null;
  duration_s: number | null;
  file_name: string | null;
  author: string | null;
  canDelete: boolean;
};
export type DiaryDay = { number: number; place: string; date: string };

const GRID_SLOTS = 6;
const TIMELINE = ["#C99A6E", "#9DB39A", "#D9BE93", "#8FA7B8", "#B98463", "#C8D6CF"];
const thumb = (id: string) => `/api/media/${id}?v=thumb`;
const full = (id: string) => `/api/media/${id}`;

export function AlbumCard({ tripId, name, people, enabled }: { tripId: string; name: string | null; people: number; enabled: boolean }) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const started = useRef(false);
  const sync = () =>
    start(async () => {
      const r = await syncICloud(tripId);
      setMsg(r.error ?? r.ok ?? null);
    });
  // Ao abrir o diário, busca novidades do álbum (uma vez).
  useEffect(() => {
    if (enabled && !started.current) {
      started.current = true;
      sync();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  if (!enabled) return null;
  return (
    <GlassCard className="flex flex-col gap-1.5 px-3.5 py-3">
      <div className="flex items-center gap-3">
        <IconCircle tone="white" size={40} className="text-[#1D4ED8]!">
          <Cloud size={20} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm font-semibold">Álbum do iCloud</span>
          <span className="truncate text-xs text-muted">
            {name ? `“${name}”` : "Álbum compartilhado"}
            {people > 0 && ` · ${plural(people, "pessoa", "pessoas")}`}
          </span>
        </span>
        <button type="button" onClick={sync} disabled={pending} aria-label="Sincronizar álbum" className="flex items-center gap-[5px] text-[11px] font-bold text-success-text">
          {pending ? <RefreshCw size={14} strokeWidth={2} aria-hidden className="animate-spin motion-reduce:animate-none" /> : <Dot color="var(--success)" />}
          {pending ? "Lendo…" : "Ao vivo"}
        </button>
      </div>
      {msg && <p role="status" className="pl-[52px] text-[11px] text-muted">{msg}</p>}
    </GlassCard>
  );
}

/** Fotos por dia e lugar, envio com EXIF e o gerador do rascunho de vídeo. */
export function DiaryView({ tripId, days, media, initialDay }: { tripId: string; days: DiaryDay[]; media: DiaryMedia[]; initialDay: number }) {
  const router = useRouter();
  const [selected, setSelected] = useState(initialDay);
  const [expanded, setExpanded] = useState(false);
  const [viewer, setViewer] = useState<DiaryMedia | null>(null);
  const [upload, setUpload] = useState<{ done: number; total: number; error?: string } | null>(null);
  const [draft, setDraft] = useState<{ clips: DraftClip[]; duration: number } | null>(null);
  const [playing, setPlaying] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const day = days.find((d) => d.number === selected) ?? days[0];

  const items = media.filter((m) => m.day_number === day?.number);
  const photos = items.filter((m) => m.kind === "photo").length;
  const videos = items.length - photos;
  const people = new Set(items.map((m) => m.author).filter(Boolean)).size;
  const limit = expanded ? items.length : items.length > GRID_SLOTS ? GRID_SLOTS - 1 : GRID_SLOTS;
  const visible = items.slice(0, limit);
  const hidden = items.length - visible.length;
  const withMedia = new Set(media.map((m) => m.day_number)).size;

  async function onFiles(files: FileList | null) {
    if (!files || !day) return;
    const list = [...files];
    setUpload({ done: 0, total: list.length });
    for (const [i, f] of list.entries()) {
      try {
        const p = f.type.startsWith("video/") ? await prepareVideo(f) : await preparePhoto(f);
        await uploadOne(tripId, day.number, p);
        setUpload({ done: i + 1, total: list.length });
      } catch (e) {
        setUpload({ done: i, total: list.length, error: (e as Error).message });
        break;
      }
    }
    if (input.current) input.current.value = "";
    setDraft(null);
    router.refresh();
    setTimeout(() => setUpload((u) => (u?.error ? u : null)), 2500);
  }

  async function remove(m: DiaryMedia) {
    if (!confirm("Apagar este item do diário?")) return;
    await fetch(full(m.id), { method: "DELETE" });
    setViewer(null);
    router.refresh();
  }

  if (!day) return <Card className="p-4 text-sm text-muted">Essa viagem ainda não tem dias.</Card>;

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5" role="group" aria-label="Dias">
        {days.map((d) => {
          const active = d.number === selected;
          return (
            <button
              key={d.number}
              type="button"
              aria-pressed={active}
              onClick={() => { setSelected(d.number); setExpanded(false); }}
              className={cn("hit h-[34px] min-w-[58px] flex-1 shrink-0 rounded-[17px] text-xs font-semibold", active ? "bg-primary text-white" : "border border-line bg-surface text-muted")}
            >
              Dia {d.number}
            </button>
          );
        })}
      </div>

      <SectionHeader
        title={day.place}
        aside={items.length > 0 ? `${plural(photos, "foto", "fotos")} · ${plural(videos, "vídeo", "vídeos")}${people ? ` · de ${plural(people, "pessoa", "pessoas")}` : ""}` : "nada ainda"}
      />

      {items.length > 0 && (
        <ul className="grid grid-cols-3 gap-1.5" aria-label={`Fotos de ${day.place}`}>
          {visible.map((m) => (
            <li key={m.id} className="relative h-[100px] overflow-hidden rounded-2xl bg-track">
              <button type="button" onClick={() => setViewer(m)} className="block size-full" aria-label={m.kind === "video" ? "Abrir vídeo" : "Abrir foto"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(m.id)} alt="" loading="lazy" className="size-full object-cover" />
              </button>
              {m.kind === "video" && (
                <span aria-hidden className="pointer-events-none absolute bottom-2 left-2 flex size-[26px] items-center justify-center rounded-full bg-white/85 text-primary">
                  <Play size={12} strokeWidth={1.8} />
                </span>
              )}
            </li>
          ))}
          {hidden > 0 && (
            <li>
              <button type="button" onClick={() => setExpanded(true)} className="flex h-[100px] w-full items-center justify-center rounded-2xl bg-primary text-[15px] font-semibold text-white">
                <span aria-hidden>+{hidden}</span>
                <span className="sr-only">Ver mais {hidden}</span>
              </button>
            </li>
          )}
        </ul>
      )}

      <input ref={input} type="file" accept="image/*,video/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} tabIndex={-1} aria-hidden />
      <Button variant="outline" size="lg" onClick={() => input.current?.click()} disabled={!!upload && !upload.error && upload.done < upload.total}>
        <ImagePlus size={18} strokeWidth={1.8} aria-hidden className="mr-2" />
        {upload && !upload.error && upload.done < upload.total ? `Enviando ${upload.done + 1} de ${upload.total}…` : `Enviar fotos e vídeos do dia ${day.number}`}
      </Button>
      {upload?.error && <p role="alert" className="text-[13px] font-semibold text-warn-text">{upload.error}</p>}
      {items.length === 0 && !upload && <p className="-mt-1 text-xs text-muted">A data da foto escolhe o dia sozinha; sem data, vai para o dia {day.number}.</p>}

      <Card as="section" aria-labelledby="video-title" className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <h2 id="video-title" className="text-sm font-semibold">Vídeo da viagem</h2>
          <span className="text-xs font-semibold text-success-text" aria-live="polite">
            {draft ? `Rascunho pronto · ${formatDuration(draft.duration)}` : `${withMedia} de ${days.length} dias`}
          </span>
        </div>
        <div className="flex gap-[3px]" aria-hidden>
          {days.map((d, i) => (
            <span key={d.number} className="h-[30px] flex-1 rounded-md" style={{ background: media.some((m) => m.day_number === d.number) ? TIMELINE[i % TIMELINE.length] : "var(--line)" }} />
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="success">Um corte por dia</Chip>
          <Chip tone="success">Legendas com dia e lugar</Chip>
          <Chip tone="success">Timeline para o DaVinci</Chip>
        </div>
        <div className="flex gap-2">
          <Button
            size="lg"
            block
            disabled={media.length === 0}
            onClick={() => {
              if (draft) setPlaying(true);
              else setDraft(buildDraft(days, media));
            }}
          >
            {draft ? "Ver rascunho" : "Gerar rascunho"}
          </Button>
          <a
            href={media.length ? `/api/diario/${tripId}/export` : undefined}
            aria-disabled={media.length === 0}
            className={cn("hit inline-flex h-11 flex-1 items-center justify-center rounded-full bg-surface-soft px-4 text-[13px] font-semibold text-ink", media.length === 0 && "pointer-events-none opacity-50")}
          >
            Abrir no DaVinci
          </a>
        </div>
      </Card>

      {viewer && (
        <div role="dialog" aria-modal="true" aria-label="Foto" className="fixed inset-0 z-50 flex flex-col bg-black/92">
          <div className="flex items-center justify-between p-3 pt-[max(12px,env(safe-area-inset-top))]">
            {viewer.canDelete ? (
              <button type="button" onClick={() => remove(viewer)} aria-label="Apagar" className="flex size-11 items-center justify-center rounded-full text-white/80">
                <Trash2 size={20} strokeWidth={1.8} aria-hidden />
              </button>
            ) : <span />}
            <span className="text-xs text-white/70">{viewer.author ?? ""}</span>
            <button type="button" onClick={() => setViewer(null)} aria-label="Fechar" className="flex size-11 items-center justify-center rounded-full text-white">
              <X size={22} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center p-2">
            {viewer.kind === "video" ? (
              <video src={full(viewer.id)} controls playsInline autoPlay className="max-h-full max-w-full" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={full(viewer.id)} alt="" className="max-h-full max-w-full object-contain" />
            )}
          </div>
        </div>
      )}

      {playing && draft && <DraftPlayer clips={draft.clips} onClose={() => setPlaying(false)} />}
    </>
  );
}

/** Prévia do rascunho: passa as mídias na ordem com a legenda do dia. */
function DraftPlayer({ clips, onClose }: { clips: DraftClip[]; onClose: () => void }) {
  const [i, setI] = useState(0);
  const c = clips[i];
  const caption = [...clips.slice(0, i + 1)].reverse().find((x) => x.caption)?.caption;
  useEffect(() => {
    if (!c) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setI((n) => (n + 1 < clips.length ? n + 1 : n)), (c.out - c.in) * 1000 * (reduce ? 1.5 : 1));
    return () => clearTimeout(t);
  }, [i, c, clips.length]);
  if (!c) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Rascunho do vídeo" className="fixed inset-0 z-50 flex flex-col bg-black">
      <div className="flex items-center justify-between p-3 pt-[max(12px,env(safe-area-inset-top))] text-white">
        <span className="text-xs text-white/70">{i + 1} / {clips.length}</span>
        <button type="button" onClick={onClose} aria-label="Fechar" className="flex size-11 items-center justify-center">
          <X size={22} strokeWidth={1.8} aria-hidden />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {c.kind === "video" ? (
          <video key={c.mediaId} src={`${full(c.mediaId)}#t=${c.in},${c.out}`} autoPlay muted playsInline className="max-h-full max-w-full" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={c.mediaId} src={full(c.mediaId)} alt="" className="max-h-full max-w-full object-contain" />
        )}
        {caption && <p className="absolute inset-x-0 bottom-10 text-center text-xl font-semibold text-white drop-shadow">{caption}</p>}
      </div>
    </div>
  );
}
