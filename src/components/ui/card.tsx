import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type CardProps<T extends ElementType> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/** Cartão branco: fundo #FFF, borda 1 px --line, raio 22. */
export function Card<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("rounded-card border border-line bg-surface", className)} {...rest} />;
}

/** Cartão de vidro menta: gradiente 155°, borda branca, sombra suave. */
export function GlassCard<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={cn("bg-glass rounded-card border border-white shadow-glass", className)} {...rest} />
  );
}

/** Cartão escuro: --primary com listras diagonais sutis, texto branco. */
export function DarkCard<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("bg-dark-card rounded-card text-white", className)} {...rest} />;
}
