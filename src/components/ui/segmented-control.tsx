import Link from "next/link";
import { cn } from "@/lib/cn";

type Item = { label: string; href: string; active?: boolean };

/** Controle segmentado em links: trilho #E7EEEB, item ativo em pílula branca. */
export function SegmentedControl({ items, label }: { items: Item[]; label: string }) {
  return (
    <nav aria-label={label} className="flex gap-1 rounded-card bg-track p-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "hit flex h-9 flex-1 items-center justify-center rounded-[18px] text-[13px] font-semibold",
            item.active ? "bg-surface text-ink shadow-seg" : "text-muted",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
