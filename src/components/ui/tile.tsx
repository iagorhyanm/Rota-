import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TileProps = {
  icon: ReactNode;
  label: string;
  dark?: boolean;
  href?: string;
  onClick?: () => void;
};

/** Tile de atalho: 76 px, ícone 20 px, rótulo 11 px. O principal é escuro. */
export function Tile({ icon, label, dark, href, onClick }: TileProps) {
  const className = cn(
    "flex h-[76px] min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-tile border text-[11px] font-semibold",
    dark ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink",
  );
  if (href) {
    return (
      <Link href={href} className={className}>
        {icon}
        {label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {icon}
      {label}
    </button>
  );
}

export function TileRow({ children }: { children: ReactNode }) {
  return <div className="flex gap-2.5">{children}</div>;
}
