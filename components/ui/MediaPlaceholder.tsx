import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ImageOff } from "lucide-react";

export type MediaTone = "gold" | "blue" | "purple" | "amber" | "red" | "ivory";

const TONE_GRADIENTS: Record<MediaTone, string> = {
  gold: "from-[#3a2e0f] via-[#17130a] to-[#080808]",
  blue: "from-[#0c1f3a] via-[#0d1420] to-[#080808]",
  purple: "from-[#241038] via-[#160e22] to-[#080808]",
  amber: "from-[#3a220c] via-[#1f140a] to-[#080808]",
  red: "from-[#3a0c14] via-[#1f0a0d] to-[#080808]",
  ivory: "from-[#2b2b26] via-[#171715] to-[#080808]",
};

const TONE_GLOW: Record<MediaTone, string> = {
  gold: "bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.35),transparent_60%)]",
  blue: "bg-[radial-gradient(circle_at_30%_20%,rgba(66,133,244,0.3),transparent_60%)]",
  purple: "bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.3),transparent_60%)]",
  amber: "bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.3),transparent_60%)]",
  red: "bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.3),transparent_60%)]",
  ivory: "bg-[radial-gradient(circle_at_30%_20%,rgba(245,243,238,0.18),transparent_60%)]",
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
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-sm border border-ivory/10 bg-obsidian/60 px-2 py-1 backdrop-blur-sm">
          <ImageOff className="h-3 w-3 text-ivory/40" strokeWidth={1.5} />
          <span className="font-body text-[9px] uppercase tracking-wider text-ivory/40">
            Placeholder
          </span>
        </div>
      )}
    </div>
  );
}
