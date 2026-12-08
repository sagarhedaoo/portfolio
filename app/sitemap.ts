import type { MetadataRoute } from "next";

const site = "https://sagarhedaoo.com";

// Regenerated on every build, so it stays current with each deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/index.md`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site}/files/resume.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
