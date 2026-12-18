export type EventType = {
  slug: string;
  title: string;
  description: string;
  mediaTone: "gold" | "blue" | "purple" | "amber" | "red" | "ivory";
};

export const eventTypes: EventType[] = [
  {
    slug: "weddings-receptions",
    title: "Weddings & Receptions",
    description:
      "Elegant lighting, sound and stage design built around the moments that matter most.",
    mediaTone: "amber",
  },
  {
    slug: "live-concerts",
    title: "Live Concerts",
    description:
      "Full-scale production power — LED, audio and trussing for performances that need to deliver.",
    mediaTone: "purple",
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    description:
      "Polished AV, presentation and lighting systems for conferences, launches and brand moments.",
    mediaTone: "blue",
  },
  {
    slug: "dj-nights",
    title: "DJ Nights",
    description:
      "High-energy sound systems and lighting built to keep the floor moving all night.",
    mediaTone: "red",
  },
  {
    slug: "exhibitions",
    title: "Exhibitions",
    description:
      "Visual displays and audio systems designed to showcase, inform and impress.",
    mediaTone: "ivory",
  },
  {
    slug: "private-celebrations",
    title: "Private Celebrations",
    description:
      "Intimate or grand — production tailored to the scale and tone of your celebration.",
    mediaTone: "gold",
  },
];
