import { getVinraEstatesOrigin } from "@/lib/siteConfig";

export default function sitemap() {
  const siteUrl = getVinraEstatesOrigin();
  const lastModified = new Date("2026-12-30T00:00:00.000Z");

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/under-the-stars`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${siteUrl}/under-the-stars/hero-entrance.webp`],
    },
    {
      url: `${siteUrl}/under-the-silver-moon`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/kbr-prime`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
