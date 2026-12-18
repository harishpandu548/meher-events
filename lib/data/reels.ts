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
    title: "Stage Lighting Setup",
    category: "Lighting",
    instagramUrl: "https://www.instagram.com/meher.events/",
    description: "Behind-the-scenes look at a full stage lighting rig in progress.",
  },
  {
    id: "reel-2",
    title: "LED Wall in Action",
    category: "LED Screens",
    instagramUrl: "https://www.instagram.com/meher.events/",
    description: "A large-format LED backdrop lighting up a live event.",
  },
  {
    id: "reel-3",
    title: "Sound Check",
    category: "Audio",
    instagramUrl: "https://www.instagram.com/meher.events/",
    description: "Line array speakers being tuned ahead of doors-open.",
  },
  {
    id: "reel-4",
    title: "Trussing Build",
    category: "Stage Trussing",
    instagramUrl: "https://www.instagram.com/meher.events/",
    description: "Ground-support trussing going up before showtime.",
  },
];
