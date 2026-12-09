import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Conteúdo de uma tela: margem lateral 20, topo 52, espaço para a navegação flutuante embaixo. */
export function Screen({
  children,
  gap = "gap-3.5",
  className,
}: {
  children: ReactNode;
  gap?: string;
  className?: string;
}) {
  return (
    <main className={cn("flex flex-col px-5 pt-[52px] pb-[calc(120px+env(safe-area-inset-bottom))]", gap, className)}>
      {children}
    </main>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-1 px-1">
      {/* Título grande do iOS: 34 px, negrito, entrelinha curta e tracking levemente negativo. */}
      <h1 className="text-[34px] leading-[41px] font-bold tracking-[-0.015em]">{title}</h1>
      {subtitle && <p className="text-[15px] leading-5 text-muted">{subtitle}</p>}
    </div>
  );
}

export function SectionHeader({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between px-1 pt-2">
      <h2 className="text-[22px] leading-7 font-bold tracking-[-0.01em]">{title}</h2>
      {aside && <span className="text-[13px] text-muted">{aside}</span>}
    </div>
  );
}

export function BackLink({ href, glass, className }: { href: string; glass?: boolean; className?: string }) {
  return (
    glass ? (
      // Sobre o mapa: botão redondo de vidro, como no Mapas.
      <Link
        href={href}
        aria-label="Voltar"
        className={cn("glass-nav flex size-11 shrink-0 items-center justify-center rounded-full text-ink shadow-nav", className)}
      >
        <ChevronLeft size={22} strokeWidth={2.2} aria-hidden />
      </Link>
    ) : (
      // Nas telas: "‹ Voltar" na cor de destaque, como a barra de navegação do iOS.
      <Link href={href} className={cn("-ml-2 flex h-11 items-center gap-0.5 self-start pr-3 text-[17px] text-primary", className)}>
        <ChevronLeft size={26} strokeWidth={2.2} aria-hidden />
        Voltar
      </Link>
    )
  );
}
