import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type CardProps<T extends ElementType> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/** Cartão branco no fundo cinza agrupado (iOS): sem borda, raio 22. */
export function Card<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("rounded-card bg-surface", className)} {...rest} />;
}

/** Cartão de destaque: branco com sombra mínima (widget do iOS). */
export function GlassCard<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={cn("bg-glass rounded-card shadow-glass", className)} {...rest} />
  );
}

/** Cartão em destaque: gradiente verde vivo (como os cartões do Fitness/Saúde), texto branco. */
export function DarkCard<T extends ElementType = "div">({ as, className, ...rest }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("bg-dark-card rounded-card text-white", className)} {...rest} />;
}
