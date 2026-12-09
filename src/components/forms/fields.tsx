import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const field =
  "h-12 w-full min-w-0 rounded-2xl border border-line bg-surface px-4 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none";

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="text-xs font-semibold text-muted">{label}</span>
      {children}
      {hint && <span className="text-[11px] text-muted">{hint}</span>}
    </label>
  );
}

export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <input className={cn(field, className)} {...rest} />;
}

export function Select({ className, ...rest }: ComponentProps<"select">) {
  return <select className={cn(field, "appearance-none", className)} {...rest} />;
}

export function TextArea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "h-auto min-h-24 py-3 leading-5", className)} {...rest} />;
}

export function FormMessage({ state }: { state?: { error?: string; ok?: string } }) {
  if (!state?.error && !state?.ok) return null;
  return (
    <p role={state.error ? "alert" : "status"} className={cn("text-[13px] font-semibold", state.error ? "text-warn-text" : "text-success-text")}>
      {state.error ?? state.ok}
    </p>
  );
}
