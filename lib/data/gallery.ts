export type GalleryImage = {
  id: string;
  category: "Stage & LED" | "Lighting" | "Audio" | "Backstage" | "Venues";
  label: string;
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
};

export const galleryImages: GalleryImage[] = [
  { id: "g1", category: "Stage & LED", label: "LED Backdrop Wall", mediaTone: "blue" },
  { id: "g2", category: "Lighting", label: "Moving Head Rig", mediaTone: "amber" },
  { id: "g3", category: "Audio", label: "Line Array Setup", mediaTone: "purple" },
  { id: "g4", category: "Backstage", label: "Crew Preparing Equipment", mediaTone: "ivory" },
  { id: "g5", category: "Venues", label: "Wedding Stage Venue", mediaTone: "gold" },
  { id: "g6", category: "Stage & LED", label: "Stage Trussing Structure", mediaTone: "ivory" },
  { id: "g7", category: "Lighting", label: "Ambient Venue Lighting", mediaTone: "amber" },
  { id: "g8", category: "Audio", label: "DJ Sound System", mediaTone: "red" },
  { id: "g9", category: "Backstage", label: "Technical Crew at Work", mediaTone: "blue" },
  { id: "g10", category: "Venues", label: "Corporate Event Hall", mediaTone: "blue" },
  { id: "g11", category: "Stage & LED", label: "Concert LED Visuals", mediaTone: "purple" },
  { id: "g12", category: "Lighting", label: "Special Effects Haze", mediaTone: "red" },
];
