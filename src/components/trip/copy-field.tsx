"use client";

import { useState } from "react";

/** Endereço da caixa de reservas com botão "Copiar". */
export function CopyField({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center justify-between rounded-card bg-white/8 py-1 pr-1 pl-3.5">
      <span className="text-[13px] font-semibold">{value}</span>
      <button
        type="button"
        onClick={copy}
        className="hit h-9 rounded-[18px] bg-mint px-4 text-xs font-bold text-primary"
      >
        <span aria-live="polite">{copied ? "Copiado" : "Copiar"}</span>
      </button>
    </div>
  );
}
