export type GalleryImage = {
  id: string;
  category: "Stage & LED" | "Lighting" | "Audio" | "Backstage" | "Venues";
  label: string;
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
  /** Optional real photo/render under /public/media; illustrative, not a completed project shot. */
  image?: string;
  /** The image's natural width/height ratio (e.g. "700/438"), used to letterbox it in this grid's fixed square tiles with no cropping. */
  imageAspect?: string;
};

export const galleryImages: GalleryImage[] = [
  { id: "g1", category: "Stage & LED", label: "LED Backdrop Wall", mediaTone: "blue", image: "/media/services/led-screens.webp", imageAspect: "1400/933" },
  { id: "g2", category: "Lighting", label: "Moving Head Rig", mediaTone: "amber", image: "/media/gallery/moving-head-rig.webp", imageAspect: "1200/800" },
  { id: "g3", category: "Audio", label: "Line Array Setup", mediaTone: "purple", image: "/media/gallery/line-array.webp", imageAspect: "1200/800" },
  { id: "g4", category: "Backstage", label: "Crew Preparing Equipment", mediaTone: "ivory", image: "/media/gallery/crew-preparing.webp", imageAspect: "1200/800" },
  { id: "g5", category: "Venues", label: "Wedding Stage Venue", mediaTone: "gold", image: "/media/event-types/weddings.webp", imageAspect: "1400/933" },
  { id: "g6", category: "Stage & LED", label: "Stage Trussing Structure", mediaTone: "ivory", image: "/media/gallery/technical-crew.webp", imageAspect: "1200/800" },
  { id: "g7", category: "Lighting", label: "Ambient Venue Lighting", mediaTone: "amber", image: "/media/gallery/ambient-lighting.webp", imageAspect: "1200/800" },
  { id: "g8", category: "Audio", label: "DJ Sound System", mediaTone: "red", image: "/media/event-types/dj-nights.webp", imageAspect: "1400/933" },
  { id: "g9", category: "Backstage", label: "Technical Crew at Work", mediaTone: "blue", image: "/media/gallery/technical-crew.webp", imageAspect: "1200/800" },
  { id: "g10", category: "Venues", label: "Corporate Event Hall", mediaTone: "blue", image: "/media/gallery/corporate-hall.webp", imageAspect: "1200/800" },
  { id: "g11", category: "Stage & LED", label: "Concert LED Visuals", mediaTone: "purple", image: "/media/gallery/concert-led.webp", imageAspect: "1200/800" },
  { id: "g12", category: "Lighting", label: "Special Effects Haze", mediaTone: "red", image: "/media/services/special-effects.webp", imageAspect: "1400/933" },
];
