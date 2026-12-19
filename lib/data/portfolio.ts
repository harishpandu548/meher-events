/**
 * Portfolio entries. Replace placeholder entries with real Meher Events
 * project photography/video as it becomes available. `illustrative: true`
 * marks entries whose imagery is a stand-in, not a completed project photo.
 */
export type PortfolioItem = {
  id: string;
  title: string;
  category: "Weddings" | "Concerts" | "Corporate" | "DJ Nights" | "Exhibitions";
  description?: string;
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
  illustrative: boolean;
  featured?: boolean;
  /** Optional real photo/render under /public/media; illustrative, not a completed project shot. */
  image?: string;
  /** The image's natural width/height ratio (e.g. "700/438"), so containers can match it exactly with no cropping. */
  imageAspect?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    title: "Full-Scale Wedding Stage Production",
    category: "Weddings",
    description: "LED backdrop, lighting and sound for a large wedding stage.",
    mediaTone: "amber",
    illustrative: true,
    featured: true,
    image: "/media/event-types/weddings.webp",
    imageAspect: "1400/933",
  },
  {
    id: "p2",
    title: "Concert-Grade Lighting Rig",
    category: "Concerts",
    description: "Moving head lighting and trussing for a live performance.",
    mediaTone: "purple",
    illustrative: true,
    featured: true,
    image: "/media/gallery/moving-head-rig.webp",
    imageAspect: "1200/800",
  },
  {
    id: "p3",
    title: "Corporate Conference AV Setup",
    category: "Corporate",
    description: "Integrated screens and audio for a corporate presentation.",
    mediaTone: "blue",
    illustrative: true,
    image: "/media/portfolio/corporate-conference.webp",
    imageAspect: "1400/933",
  },
  {
    id: "p4",
    title: "DJ Night Sound & Lighting",
    category: "DJ Nights",
    description: "High-energy sound reinforcement and lighting for a nightlife event.",
    mediaTone: "red",
    illustrative: true,
    image: "/media/event-types/dj-nights.webp",
    imageAspect: "1400/933",
  },
  {
    id: "p5",
    title: "Exhibition Display Systems",
    category: "Exhibitions",
    description: "LED and audio display systems for an exhibition floor.",
    mediaTone: "ivory",
    illustrative: true,
    image: "/media/portfolio/exhibition-display.webp",
    imageAspect: "1400/933",
  },
  {
    id: "p6",
    title: "Reception Stage Design",
    category: "Weddings",
    description: "Trussing and ambient lighting for a wedding reception.",
    mediaTone: "gold",
    illustrative: true,
    image: "/media/event-types/private-celebrations.webp",
    imageAspect: "1400/933",
  },
];
