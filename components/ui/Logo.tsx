import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Text-based placeholder brand mark.
 *
 * Replace with the supplied Meher Events logo artwork once available:
 * drop the dark-background logo file at /public/media/brand/logo-dark.png
 * (or .svg) and swap this component's markup for a <Image> of that file,
 * cropped to isolate the central mark as instructed in the brief.
 */
export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl md:text-4xl",
  };

  return (
    <Link href="/" className={cn("inline-flex flex-col items-start leading-none", className)}>
      <span
        className={cn(
          "font-display font-semibold tracking-[0.12em] text-gold-sheen",
          sizes[size]
        )}
      >
        MEHER EVENTS
      </span>
      <span className="mt-1 flex items-center gap-1.5">
        <span className="h-px w-4 bg-gold/60" />
        <span className="font-body text-[9px] uppercase tracking-[0.4em] text-ivory/50">
          Event Production
        </span>
      </span>
    </Link>
  );
}
