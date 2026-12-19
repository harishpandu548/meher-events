import { useEffect } from "react";
import { lenisRef } from "@/lib/lenis";

/** Pauses the global Lenis smooth-scroll while a fixed overlay (mobile menu, lightbox) is open. */
export function useLenisLock(locked: boolean) {
  useEffect(() => {
    if (locked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
    return () => {
      lenisRef.current?.start();
    };
  }, [locked]);
}
