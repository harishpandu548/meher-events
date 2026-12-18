import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  light,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="h-px w-10 bg-gold/60" />
      <span
        className={cn(
          "font-body text-xs uppercase tracking-[0.35em]",
          light ? "text-obsidian/60" : "text-gold/80"
        )}
      >
        {children}
      </span>
    </div>
  );
}
