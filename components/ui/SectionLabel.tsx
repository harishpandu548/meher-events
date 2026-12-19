import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  onDark,
}: {
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="h-px w-10 shrink-0 bg-gold/60" />
      <span
        className={cn(
          "font-body text-xs uppercase tracking-[0.35em]",
          onDark ? "text-gold-light/80" : "text-gold-dark/90"
        )}
      >
        {children}
      </span>
    </div>
  );
}
