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
    "flex h-[78px] min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-tile text-[12px] font-medium [&>svg]:size-[22px]",
    dark ? "bg-primary text-white" : "bg-surface text-ink [&>svg]:text-primary",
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
