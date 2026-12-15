import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // French at the root ("/offres"), English under "/en" ("/en/services").
  localePrefix: "as-needed",
  // Same URL, same language for every visitor and crawler: no redirect based on Accept-Language or cookie.
  localeDetection: false,
  // hreflang lives in each page's <head>; the middleware's Link header cannot translate slugs.
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/offres": { fr: "/offres", en: "/services" },
    "/offres/[slug]": { fr: "/offres/[slug]", en: "/services/[slug]" },
    "/offres/[slug]/[usecase]": { fr: "/offres/[slug]/[usecase]", en: "/services/[slug]/[usecase]" },
    "/realisations": { fr: "/realisations", en: "/work" },
    "/realisations/[slug]": { fr: "/realisations/[slug]", en: "/work/[slug]" },
    "/guides": "/guides",
    "/guides/[slug]": "/guides/[slug]",
    "/glossaire": { fr: "/glossaire", en: "/glossary" },
    "/a-propos": { fr: "/a-propos", en: "/about" },
    "/contact": "/contact",
    "/mentions-legales": { fr: "/mentions-legales", en: "/legal" },
    "/confidentialite": { fr: "/confidentialite", en: "/privacy" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;
