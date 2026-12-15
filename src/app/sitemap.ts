import type { MetadataRoute } from "next";
import { indexedPages } from "@/content/pages";
import { routing } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/lib/metadata";

/** One entry per page and per language, each listing its translations. Legal pages are noindex: not listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPages.flatMap(({ href, updated }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      lastModified: new Date(updated),
      alternates: { languages: languageAlternates(href) },
    })),
  );
}
