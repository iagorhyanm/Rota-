import type { ReactNode } from "react";
import { Card } from "./card";
import { IconCircle, type IconTone } from "./icon-circle";
import { cn } from "@/lib/cn";

/** Lista agrupada do iOS: caixa branca, divisórias finas que começam depois do ícone. */
export function ListCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Card as="ul" className={cn("overflow-hidden px-4 [&>li+li]:shadow-[inset_0_0.5px_0_var(--line)]", className)}>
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
    <li className="flex min-h-14 items-center gap-3 py-2.5">
      {icon && (
        <IconCircle tone={iconTone} size={36} square>
          {icon}
        </IconCircle>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[16px] leading-[21px]">{title}</span>
        {subtitle && <span className="text-[13px] leading-[18px] text-muted">{subtitle}</span>}
      </span>
      {trailing}
    </li>
  );
}
