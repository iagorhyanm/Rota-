import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const field =
  "ios-field h-12 w-full min-w-0 rounded-xl border-0 px-4 text-[16px] text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-primary/45";

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="px-1 text-[13px] text-muted">{label}</span>
      {children}
      {hint && <span className="px-1 text-xs text-muted">{hint}</span>}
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
