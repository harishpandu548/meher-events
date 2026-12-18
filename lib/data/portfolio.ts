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
  },
  {
    id: "p2",
    title: "Concert-Grade Lighting Rig",
    category: "Concerts",
    description: "Moving head lighting and trussing for a live performance.",
    mediaTone: "purple",
    illustrative: true,
    featured: true,
  },
  {
    id: "p3",
    title: "Corporate Conference AV Setup",
    category: "Corporate",
    description: "Integrated screens and audio for a corporate presentation.",
    mediaTone: "blue",
    illustrative: true,
  },
  {
    id: "p4",
    title: "DJ Night Sound & Lighting",
    category: "DJ Nights",
    description: "High-energy sound reinforcement and lighting for a nightlife event.",
    mediaTone: "red",
    illustrative: true,
  },
  {
    id: "p5",
    title: "Exhibition Display Systems",
    category: "Exhibitions",
    description: "LED and audio display systems for an exhibition floor.",
    mediaTone: "ivory",
    illustrative: true,
  },
  {
    id: "p6",
    title: "Reception Stage Design",
    category: "Weddings",
    description: "Trussing and ambient lighting for a wedding reception.",
    mediaTone: "gold",
    illustrative: true,
  },
];
