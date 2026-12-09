import { trips } from "@/lib/seed";

// Na Fase 1 as viagens vêm do seed, então todas as páginas são geradas no build.
export function generateStaticParams() {
  return trips.map((t) => ({ id: t.id }));
}

export default function TripLayout({ children }: LayoutProps<"/viagem/[id]">) {
  return children;
}
