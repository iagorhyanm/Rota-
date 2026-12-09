import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "mint" | "outline" | "success";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white",
  secondary: "ios-field text-primary",
  mint: "bg-mint text-primary",
  outline: "bg-surface text-primary",
  success: "bg-success text-white",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-[15px]",
  lg: "h-12 px-5 text-[16px]",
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

/** Cápsula do iOS: preenchida na cor de destaque, cinza com texto colorido ou tingida. */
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
