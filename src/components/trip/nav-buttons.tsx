import { Navigation } from "lucide-react";
import { cn } from "@/lib/cn";
import { googleMapsUrl, wazeUrl } from "@/lib/nav-links";
import type { Day } from "@/lib/types";

/** "Navegar" com o trajeto do dia: Google Maps (origem → destino) e Waze (destino). */
export function NavButtons({ day, dark }: { day: Pick<Day, "origin" | "destination" | "origin_lat" | "origin_lng" | "dest_lat" | "dest_lng">; dark?: boolean }) {
  const dest = { name: day.destination, lat: day.dest_lat, lng: day.dest_lng };
  const origin = { name: day.origin, lat: day.origin_lat, lng: day.origin_lng };
  const cls = cn(
    "hit flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-[13px] font-semibold",
    dark ? "bg-white/10 text-white" : "border border-line bg-surface text-ink",
  );
  return (
    <div className="flex gap-2">
      <a href={googleMapsUrl(origin, dest)} target="_blank" rel="noopener noreferrer" className={cn(cls, dark ? "bg-mint! text-primary!" : "border-primary! bg-primary! text-white!")}>
        <Navigation size={16} strokeWidth={1.8} aria-hidden /> Google Maps
      </a>
      <a href={wazeUrl(dest)} target="_blank" rel="noopener noreferrer" className={cls}>
        Waze
      </a>
    </div>
  );
}
