import "server-only";
import { cached, fetchJson } from "./cache";

export type LatLng = { lat: number; lng: number };

/** Nome do lugar → coordenadas (Nominatim/OpenStreetMap, cacheado por 30 dias). */
// O Nominatim público aceita 1 pedido por segundo: as buscas entram numa fila com intervalo.
let nominatimQueue: Promise<unknown> = Promise.resolve();
let lastNominatim = 0;
function nominatim<T>(url: string): Promise<T> {
  const run = nominatimQueue.then(async () => {
    const wait = lastNominatim + 1100 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastNominatim = Date.now();
    return fetchJson<T>(url);
  });
  nominatimQueue = run.catch(() => {});
  return run;
}

export type Geo = LatLng & { label: string; country: string | null; country_code: string | null };

type NominatimRow = { lat: string; lon: string; display_name: string; address?: { country?: string; country_code?: string } };
const country = (r: NominatimRow) => ({
  country: r.address?.country ?? null,
  country_code: r.address?.country_code ? r.address.country_code.toUpperCase().slice(0, 2) : null,
});

export async function geocode(q: string): Promise<Geo | null> {
  const query = q.trim();
  if (!query) return null;
  try {
    return await cached(`geo2:${query.toLowerCase()}`, 30 * 86400, async () => {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&accept-language=pt-BR&q=${encodeURIComponent(query)}`;
      const rows = await nominatim<NominatimRow[]>(url);
      if (!rows[0]) return null;
      return { lat: Number(rows[0].lat), lng: Number(rows[0].lon), label: rows[0].display_name, ...country(rows[0]) };
    });
  } catch {
    return null;
  }
}

/** País de um ponto (para lugares antigos que ainda não têm país). */
export async function countryAt(p: LatLng): Promise<{ country: string | null; country_code: string | null } | null> {
  const key = `${p.lat.toFixed(2)},${p.lng.toFixed(2)}`;
  try {
    return await cached(`ctry:${key}`, 180 * 86400, async () => {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=3&addressdetails=1&accept-language=pt-BR&lat=${p.lat}&lon=${p.lng}`;
      const row = await nominatim<NominatimRow>(url);
      return country(row);
    });
  } catch {
    return null;
  }
}

export type Route = { minutes: number; km: number; geometry: { type: "LineString"; coordinates: [number, number][] } };

/** Rota de carro entre dois pontos (OSRM público, cacheado por 30 dias). */
export async function drivingRoute(a: LatLng, b: LatLng): Promise<Route | null> {
  if (Math.abs(a.lat - b.lat) < 1e-4 && Math.abs(a.lng - b.lng) < 1e-4) return null;
  const coords = `${a.lng.toFixed(5)},${a.lat.toFixed(5)};${b.lng.toFixed(5)},${b.lat.toFixed(5)}`;
  try {
    return await cached(`route:${coords}`, 30 * 86400, async () => {
      const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=simplified&geometries=geojson`;
      const data = await fetchJson<{ code: string; routes: { duration: number; distance: number; geometry: Route["geometry"] }[] }>(url, {
        timeoutMs: 15000,
      });
      const r = data.routes?.[0];
      if (data.code !== "Ok" || !r) return null;
      return { minutes: Math.round(r.duration / 60), km: Math.round(r.distance / 1000), geometry: r.geometry };
    });
  } catch {
    return null;
  }
}

function haversineKm(a: LatLng, b: LatLng) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export type FuelGap = { km: number; lastStation: (LatLng & { name: string }) | null };

/**
 * Maior trecho da rota sem posto (OpenStreetMap via Overpass).
 * Amostra a linha a cada ~2 km, busca postos a até 2 km dela e mede o maior vão.
 */
export async function biggestFuelGap(route: Route): Promise<FuelGap | null> {
  const pts = route.geometry.coordinates.map(([lng, lat]) => ({ lat, lng }));
  if (pts.length < 2) return null;
  // Pontos ao longo da rota com distância acumulada
  const along: (LatLng & { d: number })[] = [{ ...pts[0], d: 0 }];
  for (let i = 1; i < pts.length; i++) along.push({ ...pts[i], d: along[i - 1].d + haversineKm(pts[i - 1], pts[i]) });
  const total = along[along.length - 1].d;
  const step = Math.max(1, Math.floor(pts.length / 60));
  const sampled = pts.filter((_, i) => i % step === 0);
  const poly = sampled.map((p) => `${p.lat.toFixed(4)} ${p.lng.toFixed(4)}`).join(" ");
  const key = `fuel:${poly.length}:${sampled[0].lat.toFixed(3)},${sampled[0].lng.toFixed(3)}:${total.toFixed(0)}`;
  try {
    const stations = await cached(key, 14 * 86400, async () => {
      // "around" com uma linha: postos a até 2 km do traçado
      const coords = sampled.map((p) => `${p.lat.toFixed(4)},${p.lng.toFixed(4)}`).join(",");
      const q = `[out:json][timeout:25];node["amenity"="fuel"](around:2000,${coords});out body 200;`;
      type Res = { elements: { lat: number; lon: number; tags?: { name?: string; brand?: string } }[] };
      let data: Res | null = null;
      for (const host of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]) {
        try {
          data = await fetchJson<Res>(host, {
            method: "POST",
            body: new URLSearchParams({ data: q }),
            timeoutMs: 20000,
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          });
          break;
        } catch {}
      }
      if (!data) throw new Error("overpass indisponível");
      return data.elements.map((e) => ({ lat: e.lat, lng: e.lon, name: e.tags?.name ?? e.tags?.brand ?? "Posto" }));
    });
    // posição de cada posto ao longo da rota (ponto mais próximo)
    const positions = stations
      .map((s) => {
        let best = along[0], bd = Infinity;
        for (const p of along) {
          const dd = haversineKm(p, s);
          if (dd < bd) { bd = dd; best = p; }
        }
        return { ...s, d: best.d };
      })
      .sort((a, b) => a.d - b.d);
    let gap = 0, last: (typeof positions)[number] | null = null, prevD = 0, prev: (typeof positions)[number] | null = null;
    for (const s of [...positions, { lat: 0, lng: 0, name: "", d: total }]) {
      if (s.d - prevD > gap) { gap = s.d - prevD; last = prev; }
      prevD = s.d;
      prev = s.name ? s : prev;
    }
    return { km: Math.round(gap), lastStation: last ? { lat: last.lat, lng: last.lng, name: last.name } : null };
  } catch {
    return null;
  }
}

/** Previsão diária (Open-Meteo, sem chave). */
export async function forecast(p: LatLng, date: string) {
  try {
    return await cached(`wx:${p.lat.toFixed(2)},${p.lng.toFixed(2)}:${date}`, 3 * 3600, async () => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&start_date=${date}&end_date=${date}`;
      const d = await fetchJson<{ daily?: { temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[]; weather_code: number[] } }>(url);
      if (!d.daily) return null;
      return {
        max: d.daily.temperature_2m_max[0],
        min: d.daily.temperature_2m_min[0],
        rainChance: d.daily.precipitation_probability_max[0],
        code: d.daily.weather_code[0],
      };
    });
  } catch {
    return null; // fora da janela de previsão (16 dias) ou sem rede
  }
}
