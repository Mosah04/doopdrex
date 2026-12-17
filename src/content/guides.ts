import type { Locale } from "@/i18n/routing";
import type { OfferId } from "./offers";

/** Guides, in display order. `id` is the key of the text in `guides.items.<id>`. */
export const guideIds = ["agent-ia-ou-automatisation", "combien-de-temps-agent-ia", "agent-ia-vs-chatbot", "prix-agent-ia"] as const;
export type GuideId = (typeof guideIds)[number];

type Guide = {
  slugs: Record<Locale, string>;
  /** The offer the guide leads to. */
  offer: OfferId;
  /** ISO dates, shown on the page and in structured data. */
  published: string;
  updated: string;
};

export const guides: Record<GuideId, Guide> = {
  "agent-ia-ou-automatisation": {
    slugs: { fr: "agent-ia-ou-automatisation", en: "ai-agent-vs-automation" },
    offer: "agents-ia",
    published: "2026-12-15",
    updated: "2026-12-17",
  },
  "combien-de-temps-agent-ia": {
    slugs: { fr: "combien-de-temps-agent-ia", en: "how-long-to-build-an-ai-agent" },
    offer: "agents-ia",
    published: "2026-12-15",
    updated: "2026-12-17",
  },
  "agent-ia-vs-chatbot": {
    slugs: { fr: "agent-ia-vs-chatbot", en: "ai-agent-vs-chatbot" },
    offer: "agents-ia",
    published: "2026-12-15",
    updated: "2026-12-17",
  },
  "prix-agent-ia": {
    slugs: { fr: "prix-agent-ia", en: "ai-agent-cost" },
    offer: "agents-ia",
    published: "2026-12-15",
    updated: "2026-12-17",
  },
};

export const guideSlug = (id: GuideId, locale: Locale) => guides[id].slugs[locale];
export const guideIdFromSlug = (slug: string, locale: Locale): GuideId | undefined =>
  guideIds.find((id) => guides[id].slugs[locale] === slug);
export const isGuideId = (id: string): id is GuideId => (guideIds as readonly string[]).includes(id);
export const guideHref = (id: GuideId, locale: Locale) =>
  ({ pathname: "/guides/[slug]", params: { slug: guideSlug(id, locale) } }) as const;
export const guidesForOffer = (offer: OfferId) => guideIds.filter((id) => guides[id].offer === offer);
