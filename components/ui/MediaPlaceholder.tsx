import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ImageOff } from "lucide-react";

export type MediaTone = "gold" | "blue" | "purple" | "amber" | "red" | "ivory";

/**
 * These panels simulate real event photography (stage lighting, night
 * shows) and are intentionally dark/vibrant regardless of the site's
 * warm ivory theme -- genuine photos will have the same contrast against
 * light section backgrounds once they replace these placeholders.
 */
const TONE_GRADIENTS: Record<MediaTone, string> = {
  gold: "from-[#4a3326] via-[#2a2015] to-[#211a12]",
  blue: "from-[#143349] via-[#1a2430] to-[#171b1f]",
  purple: "from-[#3a1526] via-[#281822] to-[#1f171b]",
  amber: "from-[#3a220c] via-[#2a1f14] to-[#201a12]",
  red: "from-[#3a0c14] via-[#281419] to-[#1f1719]",
  ivory: "from-[#453b2f] via-[#2c261e] to-[#211c17]",
};

const TONE_GLOW: Record<MediaTone, string> = {
  gold: "bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.4),transparent_60%)]",
  blue: "bg-[radial-gradient(circle_at_30%_20%,rgba(31,111,168,0.35),transparent_60%)]",
  purple: "bg-[radial-gradient(circle_at_30%_20%,rgba(122,28,58,0.38),transparent_60%)]",
  amber: "bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.32),transparent_60%)]",
  red: "bg-[radial-gradient(circle_at_30%_20%,rgba(209,59,59,0.32),transparent_60%)]",
  ivory: "bg-[radial-gradient(circle_at_30%_20%,rgba(245,223,160,0.22),transparent_60%)]",
};

type MediaPlaceholderProps = {
  tone?: MediaTone;
  label: string;
  icon?: LucideIcon;
  className?: string;
  showTag?: boolean;
};

export function MediaPlaceholder({
  tone = "gold",
  label,
  icon: Icon,
  className,
  showTag = true,
}: MediaPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br",
        TONE_GRADIENTS[tone],
        className
      )}
    >
      <div className={cn("absolute inset-0", TONE_GLOW[tone])} />
      <div className="noise-overlay" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,243,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,238,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
        {Icon && <Icon className="h-8 w-8 text-gold/70" strokeWidth={1.25} />}
        <span className="font-body text-xs uppercase tracking-[0.25em] text-ivory/50">
          {label}
        </span>
      </div>
      {showTag && (
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-sm border border-ivory/10 bg-espresso/70 px-2 py-1 backdrop-blur-sm">
          <ImageOff className="h-3 w-3 text-ivory/40" strokeWidth={1.5} />
          <span className="font-body text-[9px] uppercase tracking-wider text-ivory/40">
            Placeholder
          </span>
        </div>
      )}
    </div>
  );
}
