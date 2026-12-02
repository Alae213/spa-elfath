import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { BASE_URL, LOCALES, LOCALE_META } from "@/i18n/config";

function buildSitemapAlternates(subpath: string) {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].hreflang] = `${BASE_URL}/${loc}${subpath}`;
  }
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticSubpaths = [
    { subpath: "", priority: 1.0, changeFrequency: "weekly" as const },
    { subpath: "/product", priority: 0.8, changeFrequency: "weekly" as const },
    { subpath: "/projects", priority: 0.8, changeFrequency: "weekly" as const },
    { subpath: "/about", priority: 0.8, changeFrequency: "weekly" as const },
    { subpath: "/egtph", priority: 0.8, changeFrequency: "weekly" as const },
    { subpath: "/career", priority: 0.8, changeFrequency: "weekly" as const },
    { subpath: "/contact", priority: 0.9, changeFrequency: "weekly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const { subpath, priority, changeFrequency } of staticSubpaths) {
    const alternates = buildSitemapAlternates(subpath);
    for (const loc of LOCALES) {
      entries.push({
        url: `${BASE_URL}/${loc}${subpath}`,
        lastModified: now,
        changeFrequency,
        priority,
        alternates,
      });
    }
  }

  for (const product of PRODUCTS) {
    const subpath = `/product/${product.slug}`;
    const alternates = buildSitemapAlternates(subpath);
    for (const loc of LOCALES) {
      entries.push({
        url: `${BASE_URL}/${loc}${subpath}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates,
      });
    }
  }

  return entries;
}
