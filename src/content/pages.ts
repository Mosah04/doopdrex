import type { Locale } from "@/i18n/routing";
import type { PageHref } from "@/lib/metadata";
import { guideHref, guideIds, guides } from "./guides";
import { offerHref, offerIds } from "./offers";
import { caseHref, caseIds } from "./use-case-pages";
import { workHref, workIds } from "./work";

/** Default "last updated" date for pages without their own. Bump when the content changes. */
export const SITE_UPDATED = "2026-12-17";

type Page = { href: PageHref; updated: string };
const page = (href: PageHref, updated = SITE_UPDATED): Page => ({ href, updated });

/** Every indexable page, in both languages through `href`. Source of the sitemap. */
export const indexedPages: Page[] = [
  page("/"),
  page("/offres"),
  ...offerIds.map((id) => page((l: Locale) => offerHref(id, l))),
  ...caseIds.map((id) => page((l: Locale) => caseHref(id, l))),
  page("/realisations"),
  ...workIds.map((id) => page((l: Locale) => workHref(id, l))),
  page("/guides"),
  ...guideIds.map((id) => page((l: Locale) => guideHref(id, l), guides[id].updated)),
  page("/glossaire"),
  page("/a-propos"),
  page("/contact", "2026-12-19"),
];

/** Every page, noindex ones included: used to map a page to its other-language URL. */
export const allPages: PageHref[] = [...indexedPages.map((p) => p.href), "/mentions-legales", "/confidentialite"];
