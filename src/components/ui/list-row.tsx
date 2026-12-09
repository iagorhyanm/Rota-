import type { ReactNode } from "react";
import { Card } from "./card";
import { IconCircle, type IconTone } from "./icon-circle";
import { cn } from "@/lib/cn";

/** Caixa branca que agrupa linhas, com divisórias --line entre elas. */
export function ListCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Card as="ul" className={cn("divide-y divide-line px-3", className)}>
      {children}
    </Card>
  );
}

/** Linha de lista: ícone em círculo de 44 px, título 14/600, subtítulo 12 muted, chip à direita. */
export function ListRow({
  icon,
  iconTone = "soft",
  title,
  subtitle,
  trailing,
}: {
  icon?: ReactNode;
  iconTone?: IconTone;
  title: ReactNode;
  subtitle?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <li className="flex items-center gap-3 px-1 py-3">
      {icon && <IconCircle tone={iconTone}>{icon}</IconCircle>}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm font-semibold">{title}</span>
        {subtitle && <span className="text-xs text-muted">{subtitle}</span>}
      </span>
      {trailing}
    </li>
  );
}
