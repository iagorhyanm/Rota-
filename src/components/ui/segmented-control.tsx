import Link from "next/link";
import { cn } from "@/lib/cn";

type Item = { label: string; href: string; active?: boolean };

/** Controle segmentado em links: trilho #E7EEEB, item ativo em pílula branca. */
export function SegmentedControl({ items, label }: { items: Item[]; label: string }) {
  return (
    <nav aria-label={label} className="ios-field flex gap-0.5 rounded-full p-[3px]">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className={cn(
            "hit flex h-8 flex-1 items-center justify-center rounded-full text-[13px] font-semibold",
            item.active ? "bg-surface text-ink shadow-[0_3px_8px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.04)]" : "text-ink",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
