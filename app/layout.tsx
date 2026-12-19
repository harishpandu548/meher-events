import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { BackgroundAtmosphere } from "@/components/ui/BackgroundAtmosphere";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Intro } from "@/components/ui/Intro";
import { SITE_URL } from "@/lib/site";
import { COMPANY } from "@/lib/utils";

const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "./fonts/playfair-display-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/playfair-display-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/playfair-display-800.woff2", weight: "800", style: "normal" },
  ],
});

const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Meher Events | LED, Audio, Lighting & Stage Production in Hyderabad",
    template: "%s | Meher Events",
  },
  description:
    "Meher Events is a Hyderabad-based technical event production company offering LED screens, professional audio, DJ sound systems, stage trussing, lighting, AV solutions and special effects.",
  keywords: [
    "LED screen services Hyderabad",
    "event lighting Hyderabad",
    "professional sound systems for events",
    "stage trussing services",
    "AV production Hyderabad",
    "Meher Events",
  ],
  openGraph: {
    title: "Meher Events | We Engineer Unforgettable Experiences",
    description:
      "Professional LED screens, audio, lighting, trussing and special effects for weddings, concerts, corporate events and more — based in Hyderabad.",
    url: SITE_URL,
    siteName: "Meher Events",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meher Events | We Engineer Unforgettable Experiences",
    description:
      "Professional LED screens, audio, lighting, trussing and special effects for events in Hyderabad.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  image: `${SITE_URL}/media/gallery/concert-led.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Golnaka, Amberpet",
    addressLocality: "Hyderabad",
    postalCode: "500044",
    addressCountry: "IN",
  },
  telephone: COMPANY.phones,
  url: SITE_URL,
  sameAs: [COMPANY.instagramUrl],
  areaServed: "Hyderabad",
  description:
    "Technical event production company offering LED screens, professional audio, lighting, stage trussing, AV solutions and special effects.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased">
        <Intro />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <BackgroundAtmosphere />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </SmoothScroll>
        <ScrollToTop />
        <WhatsAppButton />
      </body>
    </html>
  );
}
