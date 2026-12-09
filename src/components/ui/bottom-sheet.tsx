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
        "relative -mt-8 flex flex-col gap-3.5 rounded-t-sheet bg-bg px-5 pt-2 pb-32 shadow-[0_-10px_30px_rgba(0,0,0,0.10)]",
        className,
      )}
    >
      <span aria-hidden className="h-[5px] w-9 self-center rounded-full bg-dot-off" />
      {children}
    </section>
  );
}
