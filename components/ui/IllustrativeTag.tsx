import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marks a real photo/render that stands in for actual Meher Events project
 * photography (e.g. a stock visual), so it's never mistaken for a completed
 * project shot.
 */
export function IllustrativeTag({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-sm border border-ivory/10 bg-espresso/70 px-2 py-1 backdrop-blur-sm",
        className
      )}
    >
      <ImageIcon className="h-3 w-3 text-ivory/40" strokeWidth={1.5} />
      <span className="font-body text-[9px] uppercase tracking-wider text-ivory/40">
        Illustrative
      </span>
    </div>
  );
}
