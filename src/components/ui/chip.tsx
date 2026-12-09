import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ChipTone = "success" | "warn" | "new" | "mint" | "white" | "plan" | "dream" | "dark";

const tones: Record<ChipTone, string> = {
  success: "bg-success-bg text-success-text",
  warn: "bg-warn-bg text-warn-text",
  new: "bg-primary text-white",
  dark: "bg-primary text-white",
  mint: "bg-mint text-primary",
  white: "bg-surface text-primary",
  plan: "bg-plan-bg text-plan-text",
  dream: "bg-dream-bg text-warn-text",
};

/** Chip de status: pílula 11 px / 600. O status sempre vem escrito, nunca só por cor. */
export function Chip({ tone = "white", children, className }: { tone?: ChipTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-[9px] py-1 text-[11px] leading-[14px] font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Ponto colorido de 8 px (acompanha texto). */
export function Dot({ color, className }: { color: string; className?: string }) {
  return <span aria-hidden className={cn("size-2 shrink-0 rounded-full", className)} style={{ background: color }} />;
}
