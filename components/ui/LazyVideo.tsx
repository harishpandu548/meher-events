"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type LazyVideoProps = {
  src: string;
  poster: string;
  className?: string;
  loop?: boolean;
  autoPlay?: boolean;
  controls?: boolean;
};

/**
 * Only attaches a <source> (so the browser starts the network request) once
 * the element is near the viewport, and only calls .play() once it is
 * actually visible. Keeps multiple reel/hero videos from all competing for
 * bandwidth and decode time at page load.
 */
export function LazyVideo({
  src,
  poster,
  className,
  loop = true,
  autoPlay = true,
  controls = false,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (autoPlay) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoPlay]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop={loop}
      playsInline
      controls={controls}
      preload="none"
      className={cn("h-full w-full object-cover", className)}
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
    </video>
  );
}
