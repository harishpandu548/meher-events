import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY } from "@/lib/utils";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://meherevents.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    url: siteUrl,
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
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  image: "",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Golnaka, Amberpet",
    addressLocality: "Hyderabad",
    postalCode: "500044",
    addressCountry: "IN",
  },
  telephone: COMPANY.phones,
  url: siteUrl,
  sameAs: [COMPANY.instagramUrl],
  areaServed: "Hyderabad",
  description:
    "Technical event production company offering LED screens, professional audio, lighting, stage trussing, AV solutions and special effects.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
