import type { MetadataRoute } from "next";
import { languageAlternates, localePath, locales, siteUrl } from "@/content/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates()).map(([locale, path]) => [locale, `${siteUrl}${path}`]),
  );

  return locales.map((locale) => ({
    url: `${siteUrl}${localePath(locale)}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.8,
    alternates: { languages },
  }));
}
