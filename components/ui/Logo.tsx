import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const LOGO_ASPECT = 1536 / 710;

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const heights = {
    sm: 34,
    md: 42,
    lg: 64,
  };

  const h = heights[size];

  return (
    <Link href="/" className={cn("inline-flex shrink-0 flex-col items-start leading-none", className)}>
      <span className="relative" style={{ height: h, width: h * LOGO_ASPECT }}>
        <Image
          src="/media/brand/logo.webp"
          alt="Meher Events"
          fill
          priority
          sizes={`${Math.round(h * LOGO_ASPECT)}px`}
          className="object-contain"
        />
      </span>
      <span className="mt-1 flex items-center gap-1.5">
        <span className="h-px w-4 bg-gold/60" />
        <span className="whitespace-nowrap font-body text-[9px] uppercase tracking-[0.35em] text-espresso/50">
          Event Production
        </span>
      </span>
    </Link>
  );
}
