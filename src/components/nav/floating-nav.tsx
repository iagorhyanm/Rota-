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
 * Barra de abas flutuante de vidro (como no iOS 26): ícone + rótulo, o conteúdo rola por baixo.
 * A aba ativa ganha a cor de destaque e uma cápsula clara por trás; a Rota IA tem o ícone sempre colorido.
 */
export function FloatingNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/entrar") || pathname.startsWith("/convite") || pathname.startsWith("/r/")) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(14px+env(safe-area-inset-bottom))] z-40 mx-auto w-full max-w-[430px] px-4">
      <nav
        aria-label="Navegação"
        className="glass-nav pointer-events-auto flex h-[64px] items-center justify-between rounded-full border-[0.5px] border-white/70 px-1.5 shadow-nav"
      >
        {DESTS.map(({ href, label, icon: Icon, match, ai }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-[54px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition-colors",
                active ? "bg-black/[0.06] text-primary" : ai ? "text-primary" : "text-ink",
              )}
            >
              <Icon size={23} strokeWidth={active ? 2.1 : 1.8} aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
