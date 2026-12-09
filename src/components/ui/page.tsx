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
    <div className="flex flex-col gap-1">
      <h1 className="text-[28px] leading-8 font-semibold tracking-[-0.02em]">{title}</h1>
      {subtitle && <p className="text-[13px] text-muted">{subtitle}</p>}
    </div>
  );
}

export function SectionHeader({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="text-[17px] font-semibold tracking-[-0.01em]">{title}</h2>
      {aside && <span className="text-xs text-muted">{aside}</span>}
    </div>
  );
}

export function BackLink({ href, glass, className }: { href: string; glass?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      aria-label="Voltar"
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full border text-ink",
        glass ? "border-white bg-white/85 backdrop-blur-md" : "border-line bg-surface",
        className,
      )}
    >
      <ChevronLeft size={20} strokeWidth={1.8} aria-hidden />
    </Link>
  );
}
