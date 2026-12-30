export default function sitemap() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.vinraestates.com"
  ).replace(/\/+$/, "");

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
      url: `${siteUrl}/kbr-prime`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/BMR_velverde`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
