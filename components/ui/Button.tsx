"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outlineLight" | "ghost";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

const base =
  "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden px-8 py-4 text-center font-body text-xs uppercase tracking-[0.14em] transition-colors duration-500 ease-cinematic";

const variants: Record<Variant, { wrap: string; text: string; liquid?: string }> = {
  primary: {
    wrap: "bg-gold-sheen bg-[length:200%_auto] bg-[position:0%_center] shadow-[0_8px_24px_-8px_rgba(156,112,43,0.5)] transition-all duration-500 hover:bg-[position:100%_center] hover:shadow-[0_10px_28px_-6px_rgba(156,112,43,0.6)]",
    text: "text-espresso",
  },
  secondary: {
    wrap: "border border-gold/50 bg-transparent hover:border-gold",
    text: "text-espresso",
    liquid: "bg-gold/10",
  },
  outlineLight: {
    wrap: "border border-gold/60 bg-transparent hover:border-gold",
    text: "text-ivory group-hover:text-espresso",
    liquid: "bg-gold",
  },
  ghost: {
    wrap: "border border-gold/40 bg-transparent px-5 py-2.5 hover:border-gold",
    text: "text-gold-dark group-hover:text-espresso",
    liquid: "bg-gold",
  },
};

function useLiquidMove() {
  const ref = useRef<HTMLElement | null>(null);
  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    ref.current?.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };
  return { ref, handleMove };
}

export function LinkButton({
  href,
  children,
  className,
  variant = "primary",
  target,
  onClick,
}: BaseProps & { href: string; target?: string; onClick?: () => void }) {
  const { ref, handleMove } = useLiquidMove();
  const v = variants[variant];
  return (
    <Link
      ref={ref as React.Ref<HTMLAnchorElement>}
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onMouseMove={handleMove}
      onClick={onClick}
      data-cursor-plain
      className={cn(base, v.wrap, className)}
    >
      {v.liquid && <span aria-hidden className={cn("liquid-fill absolute inset-0 -z-10", v.liquid)} />}
      <span className={cn("relative inline-flex items-center gap-2 transition-colors duration-500", v.text)}>{children}</span>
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
  const { ref, handleMove } = useLiquidMove();
  const v = variants[variant];
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      data-cursor-plain
      className={cn(base, v.wrap, className)}
    >
      {v.liquid && <span aria-hidden className={cn("liquid-fill absolute inset-0 -z-10", v.liquid)} />}
      <span className={cn("relative inline-flex items-center gap-2 transition-colors duration-500", v.text)}>{children}</span>
    </button>
  );
}
