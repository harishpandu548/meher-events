export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  details: string[];
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
  /** Optional real photo/render under /public/media; illustrative, not a completed project shot. */
  image?: string;
  /** The image's natural width/height ratio (e.g. "700/438"), so containers can match it exactly with no cropping. */
  imageAspect?: string;
};

export const services: Service[] = [
  {
    slug: "led-screens-video-walls",
    title: "LED Screens & Video Walls",
    shortTitle: "LED Screens",
    tagline: "Large-format visual impact, built to scale with your stage.",
    description:
      "Large-format LED displays, stage backdrops and visual presentation systems that turn any stage into a cinematic focal point.",
    details: [
      "High-resolution indoor and outdoor LED panels",
      "Custom stage backdrop configurations",
      "Live feed, presentation and branding playback",
      "Seamless integration with stage design and trussing",
    ],
    mediaTone: "blue",
    image: "/media/services/led-screens.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "professional-audio",
    title: "Professional Audio",
    shortTitle: "Audio",
    tagline: "Clarity and power, tuned to the room and the moment.",
    description:
      "Professional speakers, line arrays, audio mixing and sound reinforcement solutions engineered for clear, powerful sound at any scale.",
    details: [
      "Line array and point-source speaker systems",
      "Live mixing for performances, speeches and ceremonies",
      "DJ sound systems for receptions and nightlife events",
      "Wireless microphones and monitor setups",
    ],
    mediaTone: "purple",
    image: "/media/services/professional-audio.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "stage-trussing",
    title: "Stage Trussing",
    shortTitle: "Trussing",
    tagline: "The structural backbone behind every great production.",
    description:
      "Stage structures, lighting supports and event production infrastructure engineered for safety and visual scale.",
    details: [
      "Ground-support and suspended truss systems",
      "Custom stage structures for weddings and concerts",
      "Rigging for lighting, LED and speaker loads",
      "Structural planning around venue constraints",
    ],
    mediaTone: "ivory",
    image: "/media/gallery/technical-crew.webp",
    imageAspect: "1200/800",
  },
  {
    slug: "lighting",
    title: "Lighting",
    shortTitle: "Lighting",
    tagline: "Atmosphere, drama and precision — engineered in light.",
    description:
      "Moving heads, stage washes, intelligent lighting and atmospheric event lighting designed to shape mood and highlight every moment.",
    details: [
      "Moving head and intelligent lighting fixtures",
      "Architectural and ambient venue lighting",
      "Stage wash, spot and effect lighting",
      "Programmed lighting cues for performances and ceremonies",
    ],
    mediaTone: "amber",
    image: "/media/gallery/moving-head-rig.webp",
    imageAspect: "1200/800",
  },
  {
    slug: "audio-visual-solutions",
    title: "Audio-Visual Solutions",
    shortTitle: "AV Solutions",
    tagline: "Every screen, speaker and signal, working as one system.",
    description:
      "Integrated audio and visual systems for professional event presentations — from corporate conferences to large-scale productions.",
    details: [
      "Integrated AV system design and operation",
      "Presentation, livestream and hybrid event support",
      "Signal management across multiple screens and zones",
      "On-site technical crew for seamless execution",
    ],
    mediaTone: "blue",
    image: "/media/services/audio-visual-solutions.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "special-effects",
    title: "Special Effects",
    shortTitle: "SFX",
    tagline: "The finishing touch that turns a moment into a memory.",
    description:
      "Event special effects and atmospheric enhancements, subject to venue requirements and availability, for an added layer of spectacle.",
    details: [
      "Atmospheric and stage effects",
      "Synchronized with lighting and music cues",
      "Deployed in line with venue safety requirements",
      "Available subject to event type and venue approval",
    ],
    mediaTone: "red",
    image: "/media/services/special-effects.webp",
    imageAspect: "1400/933",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
