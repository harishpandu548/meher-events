import type Lenis from "lenis";

/**
 * Shared handle to the single Lenis instance created by <SmoothScroll>.
 * Lets overlays (mobile menu, lightboxes) pause/resume page scroll with
 * lenisRef.current?.stop() / .start() without prop-drilling.
 */
export const lenisRef: { current: Lenis | null } = { current: null };
