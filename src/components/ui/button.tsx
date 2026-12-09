import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "mint" | "outline" | "success";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white",
  secondary: "bg-surface-soft text-ink",
  mint: "bg-mint text-primary font-bold",
  outline: "bg-surface text-ink border border-line",
  success: "bg-success text-white",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-[13px]",
  lg: "h-11 px-4 text-[13px]",
};

type Common = { variant?: Variant; size?: Size; block?: boolean; className?: string; children: ReactNode };

export function buttonClass({ variant = "primary", size = "md", block, className }: Omit<Common, "children">) {
  return cn(
    "hit inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap",
    variants[variant],
    sizes[size],
    block && "flex-1",
    className,
  );
}

/** Pílula de 40–44 px. Primário escuro, secundário #F1F5F3. */
export function Button({
  variant,
  size,
  block,
  className,
  type = "button",
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<"button">, "className">) {
  return <button type={type} className={buttonClass({ variant, size, block, className })} {...rest} />;
}

export function ButtonLink({
  variant,
  size,
  block,
  className,
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<typeof Link>, "className">) {
  return <Link className={buttonClass({ variant, size, block, className })} {...rest} />;
}
