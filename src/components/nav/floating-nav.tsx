"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, House, MapPin, MessageSquare } from "lucide-react";
import type { ComponentType } from "react";
import { SparkIcon } from "@/components/ui/spark-icon";
import { cn } from "@/lib/cn";

type Dest = { href: string; label: string; icon: ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>; match: (p: string) => boolean; ai?: boolean };

const DESTS: Dest[] = [
  { href: "/", label: "Viagens", icon: House, match: (p) => p === "/" || p.startsWith("/viagem") },
  { href: "/mapa", label: "Mapa", icon: MapPin, match: (p) => p.startsWith("/mapa") },
  { href: "/ia", label: "Rota IA", icon: SparkIcon, match: (p) => p.startsWith("/ia"), ai: true },
  { href: "/diario", label: "Diário", icon: Camera, match: (p) => p.startsWith("/diario") },
  { href: "/ingles", label: "Inglês", icon: MessageSquare, match: (p) => p.startsWith("/ingles") },
];

/**
 * Navegação flutuante: pílula de vidro de 64 px, 36 px das laterais e 22 px do fundo.
 * Ativo = fundo --primary e ícone branco; a Rota IA fica sempre com fundo --mint.
 */
export function FloatingNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/entrar") || pathname.startsWith("/convite") || pathname.startsWith("/r/")) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(22px+env(safe-area-inset-bottom))] z-40 mx-auto w-full max-w-[430px] px-9">
      <nav
        aria-label="Navegação"
        className="glass-nav pointer-events-auto flex h-16 items-center justify-around rounded-[32px] border border-white px-2 shadow-nav"
      >
        {DESTS.map(({ href, label, icon: Icon, match, ai }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex size-12 items-center justify-center rounded-full",
                active ? "bg-primary text-white" : ai ? "bg-mint text-primary" : "text-muted",
              )}
            >
              <Icon size={22} strokeWidth={1.8} aria-hidden />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
