"use client";

import { cn } from "@/lib/cn";

/** Só o desenho do interruptor (50 × 30). Use dentro de um <button role="switch">. */
export function ToggleTrack({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors duration-200 ease-out motion-reduce:transition-none",
        on ? "bg-success" : "bg-toggle-off",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] left-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.16)]",
          "transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none",
          on && "translate-x-5",
        )}
      />
    </span>
  );
}

/** Linha inteira clicável com título, descrição e interruptor (ex.: "Visão simples pros pais"). */
export function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-3 rounded-card bg-surface px-4 py-3 text-left"
    >
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-ink">{title}</span>
        {description && <span className="text-xs text-muted">{description}</span>}
      </span>
      <ToggleTrack on={checked} />
    </button>
  );
}
