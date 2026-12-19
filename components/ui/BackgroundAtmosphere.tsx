/**
 * Fixed, full-viewport ambient layer sitting behind every section. Section
 * backgrounds use slight transparency (e.g. bg-ivory/95) so these faint
 * warm gold blooms and the paper-grain texture bleed through subtly
 * everywhere, instead of the page reading as flat stacked white boxes.
 */
export function BackgroundAtmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-ivory" />
      <div className="absolute -left-1/4 -top-1/4 h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.1),transparent_70%)] blur-3xl" />
      <div className="absolute -right-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(184,138,68,0.08),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-[65vh] w-[65vh] rounded-full bg-[radial-gradient(circle,rgba(245,223,160,0.12),transparent_70%)] blur-3xl" />
      <div className="noise-overlay opacity-[0.015]" />
    </div>
  );
}
