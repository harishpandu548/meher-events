import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden px-8 py-4 font-body text-xs uppercase tracking-[0.2em] transition-all duration-500 ease-cinematic";

const variants: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary: "bg-gold text-obsidian hover:bg-champagne",
  secondary:
    "border border-ivory/30 text-ivory hover:border-gold hover:text-gold",
  ghost: "text-ivory/80 hover:text-gold",
};

export function LinkButton({
  href,
  children,
  className,
  variant = "primary",
  target,
}: BaseProps & { href: string; target?: string }) {
  return (
    <Link
      href={href}
      target={target}
      className={cn(base, variants[variant], className)}
    >
      <span className="relative z-10">{children}</span>
    </Link>
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  onClick,
  type = "button",
}: BaseProps & { onClick?: () => void; type?: "button" | "submit" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(base, variants[variant], className)}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
