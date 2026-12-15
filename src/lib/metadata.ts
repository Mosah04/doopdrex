import type { Metadata } from "next";
import { site } from "@/config/site";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export type Href = Parameters<typeof getPathname>[0]["href"];
/** A page's link target; a function when the slug differs per language. */
export type PageHref = Href | ((locale: Locale) => Href);

export const resolve = (href: PageHref, locale: Locale) => (typeof href === "function" ? href(locale) : href);
const ogLocale = (locale: Locale) => (locale === "fr" ? "fr_FR" : "en_US");

/** Path of a page in a given language, e.g. "/en/services/ai-agents". */
export const localePath = (locale: Locale, href: PageHref) => getPathname({ locale, href: resolve(href, locale) });

/** Internal (pre-rewrite) path of a page, e.g. "/en/offres/ai-agents": what the server sees before next-intl rewrites. */
export function internalPath(locale: Locale, href: PageHref) {
  const h = resolve(href, locale);
  const path =
    typeof h === "string"
      ? h
      : Object.entries("params" in h ? (h.params as Record<string, string>) : {}).reduce<string>((p, [k, v]) => p.replace(`[${k}]`, v), h.pathname);
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Absolute URL of a page in a given language. */
export function absoluteUrl(locale: Locale, href: PageHref) {
  return new URL(getPathname({ locale, href: resolve(href, locale) }), site.url).toString();
}

/** URL of the page in every language plus x-default, for hreflang alternates. */
export function languageAlternates(href: PageHref) {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
    "x-default": absoluteUrl(routing.defaultLocale, href),
  };
}

/** Title with the brand appended once. */
export const brandTitle = (title: string) => (title.includes(site.name) ? title : `${title} · ${site.name}`);

/**
 * Title, description, canonical URL, alternates and social cards for a page.
 * `image` is the page's own social card path; defaults to the language's card.
 */
export function pageMetadata(locale: Locale, href: PageHref, title: string, description: string, image?: string): Metadata {
  const url = absoluteUrl(locale, href);
  const full = brandTitle(title);
  const imageUrl = new URL(image ?? `${locale === routing.defaultLocale ? "" : `/${locale}`}/opengraph-image`, site.url).toString();
  const images = [{ url: imageUrl, width: 1200, height: 630, alt: full }];
  return {
    title: { absolute: full },
    description,
    // Let engines quote long passages and show large previews.
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
    alternates: { canonical: url, languages: languageAlternates(href) },
    openGraph: {
      title: full, description, url, siteName: site.name, type: "website", images,
      locale: ogLocale(locale),
      alternateLocale: routing.locales.filter((l) => l !== locale).map(ogLocale),
    },
    twitter: { card: "summary_large_image", title: full, description, images: [imageUrl] },
  };
}
