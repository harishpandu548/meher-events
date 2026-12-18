# Media Assets

This folder is where real Meher Events photography, video and brand assets
go once available. The site currently renders CSS-based placeholder
treatments (see `components/ui/MediaPlaceholder.tsx`) everywhere a real
photo or video would go, so the layout works today and real media can be
swapped in without touching component code.

## Suggested structure

```
public/media/
  brand/
    logo-dark.png        # ornamental gold logo, dark-background version
    logo-light.png        # light-background version, if used
  hero/
    hero-video.mp4         # background video for the homepage hero
    hero-poster.jpg        # fallback poster image if video is unavailable
  services/
    led-screens.jpg
    professional-audio.jpg
    stage-trussing.jpg
    lighting.jpg
    audio-visual.jpg
    special-effects.jpg
  event-types/
    weddings.jpg
    concerts.jpg
    corporate.jpg
    dj-nights.jpg
    exhibitions.jpg
    private-celebrations.jpg
  portfolio/
    ...project photos, named per entry in lib/data/portfolio.ts
  gallery/
    ...general gallery photos, named per entry in lib/data/gallery.ts
  reels/
    ...optional local video files referenced from lib/data/reels.ts
```

## How to swap in real media

1. Drop files into the matching folder above.
2. In the relevant component (e.g. `components/home/Hero.tsx`,
   `components/home/ServicesShowcase.tsx`), replace the `<MediaPlaceholder />`
   usage with a Next.js `<Image>` (or `<video>` for the hero) pointing at the
   new file under `/media/...`.
3. For Instagram reels, edit `lib/data/reels.ts` — add `localVideoSrc` and/or
   `thumbnail` fields to enable in-page playback instead of linking out to
   Instagram.
4. For the logo, replace `components/ui/Logo.tsx`'s text mark with an
   `<Image src="/media/brand/logo-dark.png" ... />`, cropped/sized per the
   brand guidance (isolate the central mark for the navbar; the full
   ornamental logo can be used in the footer).

No real photos, video or logo files have been supplied yet, so none are
fabricated here — every visual in the site is clearly labeled as a
placeholder until real assets are added.
