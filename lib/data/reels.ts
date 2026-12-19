/**
 * Instagram Reels configuration.
 *
 * Add or replace entries here to update the "Experience Meher Events in
 * Motion" section without touching any layout code.
 *
 * - instagramUrl: the public reel URL on instagram.com/meher.events
 * - localVideoSrc: optional path under /public/media/reels for a provided
 *   video file (mp4) to allow in-page playback instead of linking out
 * - thumbnail: optional path under /public/media/reels for a custom poster
 *   image; omit to use the generated placeholder treatment
 */
export type Reel = {
  id: string;
  title: string;
  category: string;
  instagramUrl: string;
  localVideoSrc?: string;
  thumbnail?: string;
  description: string;
};

export const reels: Reel[] = [
  {
    id: "reel-1",
    title: "LED Panel Assembly",
    category: "LED Screens",
    instagramUrl: "https://www.instagram.com/meher.events/",
    localVideoSrc: "/media/reels/reel-1.mp4",
    thumbnail: "/media/reels/reel-1.jpg",
    description: "Technicians prepping and racking LED display panels ahead of load-in.",
  },
  {
    id: "reel-2",
    title: "Stage Rig Lift",
    category: "Stage Trussing",
    instagramUrl: "https://www.instagram.com/meher.events/",
    localVideoSrc: "/media/reels/reel-2.mp4",
    thumbnail: "/media/reels/reel-2.jpg",
    description: "A fully rigged LED and lighting truss structure being hoisted into position by crane.",
  },
  {
    id: "reel-3",
    title: "Show Programming",
    category: "Lighting",
    instagramUrl: "https://www.instagram.com/meher.events/",
    localVideoSrc: "/media/reels/reel-3.mp4",
    thumbnail: "/media/reels/reel-3.jpg",
    description: "Behind-the-scenes look at lighting and show-control programming on site.",
  },
  {
    id: "reel-4",
    title: "LED Display Live",
    category: "LED Screens",
    instagramUrl: "https://www.instagram.com/meher.events/",
    localVideoSrc: "/media/reels/reel-4.mp4",
    thumbnail: "/media/reels/reel-4.jpg",
    description: "A large-format LED backdrop lit up and running live at an event.",
  },
];
