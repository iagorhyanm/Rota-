"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MlMap } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type MapLine = { coords: [number, number][]; kind: "today" | "other" };
export type MapPoint = { lng: number; lat: number; color: string; label?: string; size?: number; title?: string };

const KEY = process.env.NEXT_PUBLIC_MAPTILER_KEY;
// Sem chave: OpenFreeMap (gratuito, sem cadastro). Com chave: MapTiler.
const STYLE = KEY
  ? `https://api.maptiler.com/maps/dataviz-light/style.json?key=${KEY}`
  : "https://tiles.openfreemap.org/styles/positron";

/** Mapa MapLibre com rota do dia (verde, contínua), demais trechos (pontilhados) e marcadores. */
export function MapView({
  lines = [],
  points = [],
  className,
  label,
  padding = 48,
  maxZoom = 11,
}: {
  lines?: MapLine[];
  points?: MapPoint[];
  className?: string;
  label: string;
  padding?: number | { top: number; bottom: number; left: number; right: number };
  maxZoom?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const [failed, setFailed] = useState(false);
  const data = JSON.stringify({ lines, points });

  useEffect(() => {
    let cancelled = false;
    let markers: { remove: () => void }[] = [];
    (async () => {
      const mod = await import("maplibre-gl");
      const ml = ((mod as unknown as { default?: typeof mod }).default ?? mod) as typeof mod;
      // O bundler não copia o worker do MapLibre: ele fica em public/vendor (copiado por scripts/copy-maplibre-worker.mjs).
      const worker = `/vendor/maplibre-gl-worker-${ml.getVersion()}.mjs`;
      if (ml.getWorkerUrl() !== worker) ml.setWorkerUrl(worker);
      if (cancelled || !box.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const { lines: ls, points: ps } = JSON.parse(data) as { lines: MapLine[]; points: MapPoint[] };
      const all: [number, number][] = [...ls.flatMap((l) => l.coords), ...ps.map((p) => [p.lng, p.lat] as [number, number])];

      if (!map.current) {
        map.current = new ml.Map({
          container: box.current,
          style: STYLE,
          center: all[0] ?? [-49.1, -5.4],
          zoom: 3,
          attributionControl: { compact: true },
          cooperativeGestures: false,
          fadeDuration: reduce ? 0 : 300,
        });
        // atribuição começa recolhida (o "i" abre)
        map.current!.once("load", () => box.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"));
        map.current!.on("error", (e) => {
          if (String(e.error?.message ?? "").includes("style")) setFailed(true);
        });
      }
      const m = map.current!;
      const draw = () => {
        for (const id of ["route-other", "route-today", "route-today-casing"]) if (m.getLayer(id)) m.removeLayer(id);
        for (const id of ["route-other", "route-today"]) if (m.getSource(id)) m.removeSource(id);
        const fc = (kind: MapLine["kind"]) => ({
          type: "FeatureCollection" as const,
          features: ls.filter((l) => l.kind === kind).map((l) => ({ type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: l.coords } })),
        });
        m.addSource("route-other", { type: "geojson", data: fc("other") });
        m.addSource("route-today", { type: "geojson", data: fc("today") });
        m.addLayer({ id: "route-other", type: "line", source: "route-other", paint: { "line-color": "#6E827C", "line-width": 2.5, "line-dasharray": [2, 2] }, layout: { "line-cap": "round" } });
        m.addLayer({ id: "route-today-casing", type: "line", source: "route-today", paint: { "line-color": "#FFFFFF", "line-width": 8 }, layout: { "line-cap": "round", "line-join": "round" } });
        m.addLayer({ id: "route-today", type: "line", source: "route-today", paint: { "line-color": "#1F9D6B", "line-width": 5 }, layout: { "line-cap": "round", "line-join": "round" } });
        markers.forEach((mk) => mk.remove());
        markers = ps.map((p) => {
          const el = document.createElement("div");
          el.style.cssText = "display:flex;align-items:center;gap:6px;pointer-events:none";
          const dot = document.createElement("span");
          const s = p.size ?? 18;
          dot.style.cssText = `width:${s}px;height:${s}px;border-radius:999px;background:${p.color};border:2px solid #fff;box-shadow:0 2px 6px rgba(12,31,27,.25);flex:none`;
          el.appendChild(dot);
          if (p.label) {
            const t = document.createElement("span");
            t.textContent = p.label;
            t.style.cssText = "background:#fff;border-radius:999px;padding:3px 9px;font:600 12px/16px var(--font-inter-tight),system-ui;color:#0C1F1B;white-space:nowrap;box-shadow:0 2px 6px rgba(12,31,27,.12)";
            el.appendChild(t);
          }
          if (p.title) el.title = p.title;
          return new ml.Marker({ element: el, anchor: "left", offset: [-s / 2, 0] }).setLngLat([p.lng, p.lat]).addTo(m);
        });
        if (all.length > 1) {
          const b = new ml.LngLatBounds(all[0], all[0]);
          all.forEach((c) => b.extend(c));
          m.fitBounds(b, { padding, maxZoom, animate: !reduce, duration: 600 });
        } else if (all.length === 1) {
          m.jumpTo({ center: all[0], zoom: Math.min(maxZoom, 9) });
        }
      };
      if (m.isStyleLoaded()) draw();
      else m.once("load", draw);
    })().catch(() => setFailed(true));
    return () => {
      cancelled = true;
      markers.forEach((mk) => mk.remove());
    };
  }, [data, padding, maxZoom]);

  useEffect(() => () => { map.current?.remove(); map.current = null; }, []);

  return (
    <div className={cn("relative overflow-hidden bg-map-land", className)} role="img" aria-label={label}>
      <div ref={box} className="absolute! inset-0" />
      {failed && <p className="absolute inset-x-0 top-1/2 text-center text-xs text-muted">Mapa indisponível sem internet.</p>}
    </div>
  );
}
