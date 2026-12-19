import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual look at Meher Events' LED, lighting, audio and stage production work in Hyderabad.",
};

export default function GalleryPage() {
  return (
    <section className="relative bg-ivory/95 pt-32 sm:pt-36 lg:pt-44">
      <div className="container-prod pb-6 text-center">
        <h1 className="font-display text-5xl font-extrabold leading-[0.98] text-espresso sm:text-6xl">
          Gallery
        </h1>
        <p className="mx-auto mt-5 max-w-xl font-body text-base text-muted">
          Production moments across LED, lighting, audio and stage design.
        </p>
      </div>
      <GalleryGrid />
    </section>
  );
}
