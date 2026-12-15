import { allPages } from "@/content/pages";
import type { Locale } from "@/i18n/routing";
import { internalPath, localePath } from "./metadata";

export const otherLocale = (locale: Locale): Locale => (locale === "fr" ? "en" : "fr");

/**
 * Current path -> same page in the other language, computed on the server for every page.
 * Keyed by both the public and the internal path: the server sees the latter, the browser the former.
 */
export function alternatePaths(locale: Locale): Record<string, string> {
  const target = otherLocale(locale);
  return Object.fromEntries(
    allPages.flatMap((href) => {
      const other = localePath(target, href);
      return [
        [localePath(locale, href), other],
        [internalPath(locale, href), other],
      ];
    }),
  );
}

/** Home page of a language, used when a path has no known counterpart. */
export const homePath = (locale: Locale) => localePath(locale, "/");
