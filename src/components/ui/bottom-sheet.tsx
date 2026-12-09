import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Folha que sobe sobre o mapa: raio superior 28, alça 36 × 5, sobreposição de 28 px.
 * Na Fase 6 ela ganha arraste (spring sem quique) sobre o mapa real.
 */
export function BottomSheet({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "relative -mt-7 flex flex-col gap-3.5 rounded-t-sheet bg-bg px-5 pt-2.5 pb-32 shadow-[0_-8px_24px_rgba(12,31,27,0.06)]",
        className,
      )}
    >
      <span aria-hidden className="h-[5px] w-9 self-center rounded-full bg-toggle-off" />
      {children}
    </section>
  );
}
