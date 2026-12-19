export type EventType = {
  slug: string;
  title: string;
  description: string;
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
  /** Optional real photo under /public/media; illustrative, not a completed project shot. */
  image?: string;
  /** The image's natural width/height ratio (e.g. "700/438"), so containers can match it exactly with no cropping. */
  imageAspect?: string;
};

export const eventTypes: EventType[] = [
  {
    slug: "weddings-receptions",
    title: "Weddings & Receptions",
    description:
      "Elegant lighting, sound and stage design built around the moments that matter most.",
    mediaTone: "amber",
    image: "/media/event-types/weddings.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "live-concerts",
    title: "Live Concerts",
    description:
      "Full-scale production power — LED, audio and trussing for performances that need to deliver.",
    mediaTone: "purple",
    image: "/media/event-types/live-concerts.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    description:
      "Polished AV, presentation and lighting systems for conferences, launches and brand moments.",
    mediaTone: "blue",
    image: "/media/event-types/corporate-events.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "dj-nights",
    title: "DJ Nights",
    description:
      "High-energy sound systems and lighting built to keep the floor moving all night.",
    mediaTone: "red",
    image: "/media/event-types/dj-nights.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "exhibitions",
    title: "Exhibitions",
    description:
      "Visual displays and audio systems designed to showcase, inform and impress.",
    mediaTone: "ivory",
    image: "/media/event-types/exhibitions.webp",
    imageAspect: "1400/933",
  },
  {
    slug: "private-celebrations",
    title: "Private Celebrations",
    description:
      "Intimate or grand — production tailored to the scale and tone of your celebration.",
    mediaTone: "gold",
    image: "/media/event-types/private-celebrations.webp",
    imageAspect: "1400/933",
  },
];
