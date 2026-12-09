import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type IconTone = "soft" | "mint" | "warn" | "white" | "dark" | "glass";

const tones: Record<IconTone, string> = {
  soft: "bg-icon-soft text-primary",
  mint: "bg-mint text-primary",
  warn: "bg-warn-bg text-warn-icon",
  white: "bg-surface text-primary",
  dark: "bg-primary text-mint",
  glass: "bg-white/12 text-mint",
};

/** Ícone dentro de um círculo. Tamanhos usados nas telas: 22, 28, 32, 36, 40, 44. */
export function IconCircle({
  children,
  tone = "soft",
  size = 44,
  square,
  className,
}: {
  children: ReactNode;
  tone?: IconTone;
  size?: number;
  /** Quadrado arredondado (ícone de linha do Ajustes) em vez de círculo. */
  square?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center", square ? "rounded-[10px]" : "rounded-full", tones[tone], className)}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}
