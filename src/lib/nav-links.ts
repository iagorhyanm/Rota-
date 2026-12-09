/** Links para abrir o trajeto do dia no Google Maps e no Waze (funcionam no app ou no navegador). */
type Spot = { name: string; lat?: number | null; lng?: number | null };

const where = (s: Spot) => (s.lat != null && s.lng != null ? `${s.lat},${s.lng}` : s.name);

export function googleMapsUrl(origin: Spot | null, destination: Spot) {
  const p = new URLSearchParams({ api: "1", destination: where(destination), travelmode: "driving" });
  if (origin && origin.name !== destination.name) p.set("origin", where(origin));
  return `https://www.google.com/maps/dir/?${p}`;
}

export function wazeUrl(destination: Spot) {
  return destination.lat != null && destination.lng != null
    ? `https://waze.com/ul?ll=${destination.lat},${destination.lng}&navigate=yes`
    : `https://waze.com/ul?q=${encodeURIComponent(destination.name)}&navigate=yes`;
}
