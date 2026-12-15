import { site } from "@/config/site";
import { guideHref, guideIds } from "@/content/guides";
import { offerHref, offerIds } from "@/content/offers";
import { caseHref, caseIds } from "@/content/use-case-pages";
import { workHref, workIds } from "@/content/work";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/metadata";
import en from "../../../messages/en.json";
import fr from "../../../messages/fr.json";

export const dynamic = "force-static";

type Messages = typeof fr;

/** Plain-text map of the site for AI assistants and agents (llmstxt.org), built from the site's own copy. */
function section(locale: Locale, m: Messages) {
  const link = (title: string, href: Parameters<typeof absoluteUrl>[1], text: string) => `- [${title}](${absoluteUrl(locale, href)}): ${text}`;
  const isFr = locale === "fr";
  return [
    `## ${isFr ? "Offres (français)" : "Services (English)"}`,
    ...offerIds.map((id) => link(m.offers.items[id].name, offerHref(id, locale), `${m.offers.items[id].promise} ${m.offers.items[id].summary}`)),
    ...caseIds.map((id) => link(m.useCasePages[id].title, caseHref(id, locale), m.useCasePages[id].answer)),
    "",
    "## Guides",
    ...guideIds.map((id) => link(m.guides.items[id].title, guideHref(id, locale), m.guides.items[id].answer)),
    link(m.glossary.title, "/glossaire", m.glossary.lead),
    "",
    `## ${isFr ? "Réalisations et démos" : "Work and demos"}`,
    ...workIds.map((id) => link(m.work.items[id].title, workHref(id, locale), m.work.items[id].summary)),
    "",
    `## ${isFr ? "Le studio" : "The studio"}`,
    link(m.about.title, "/a-propos", m.about.lead),
    link("Contact", "/contact", m.meta.contact.description),
    "",
  ];
}

export function GET() {
  const body = [
    "# DoopDrex",
    "",
    `> ${en.llms.summary}`,
    "",
    fr.llms.summary,
    "",
    ...en.llms.facts.map((f) => `- ${f}`),
    "",
    ...section("en", en as Messages),
    ...section("fr", fr),
    "## Optional",
    `- [Sitemap](${site.url}/sitemap.xml)`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
