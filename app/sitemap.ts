import type { MetadataRoute } from "next";

const siteUrl = "https://meherevents.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/portfolio", "/gallery", "/contact"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
