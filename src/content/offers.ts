import type { Locale } from "@/i18n/routing";
import type { WorkId } from "./work";

/**
 * The five offers, in display order. `id` is the key of the offer's text in
 * messages/{locale}.json (`offers.items.<id>`); `slugs` are the URL segments.
 */
export const offerIds = ["agents-ia", "logiciels-sur-mesure", "automatisation", "sites-web", "suivi"] as const;
export type OfferId = (typeof offerIds)[number];

type Offer = {
  /** Flagship (high-ticket) offers get the full sales page and lead the lists. */
  tier: "flagship" | "complement";
  slugs: Record<Locale, string>;
  /** The project or demo that proves this offer, if any. */
  proof: WorkId | null;
  /** Offers worth suggesting next. */
  related: OfferId[];
};

export const offers: Record<OfferId, Offer> = {
  "agents-ia": {
    tier: "flagship",
    slugs: { fr: "agents-ia", en: "ai-agents" },
    proof: "agent-support",
    related: ["automatisation", "suivi"],
  },
  "logiciels-sur-mesure": {
    tier: "flagship",
    slugs: { fr: "logiciels-sur-mesure", en: "custom-software" },
    proof: "plateforme-evenement",
    related: ["agents-ia", "suivi"],
  },
  automatisation: {
    tier: "complement",
    slugs: { fr: "automatisation", en: "automation" },
    proof: "factures",
    related: ["agents-ia", "logiciels-sur-mesure"],
  },
  "sites-web": {
    tier: "complement",
    slugs: { fr: "sites-web", en: "websites" },
    proof: null,
    related: ["automatisation", "suivi"],
  },
  suivi: {
    tier: "complement",
    slugs: { fr: "suivi", en: "care-plan" },
    proof: "plateforme-evenement",
    related: ["logiciels-sur-mesure", "agents-ia"],
  },
};

export const flagshipIds = offerIds.filter((id) => offers[id].tier === "flagship");
export const complementIds = offerIds.filter((id) => offers[id].tier === "complement");

export const offerSlug = (id: OfferId, locale: Locale) => offers[id].slugs[locale];

export const offerIdFromSlug = (slug: string, locale: Locale): OfferId | undefined =>
  offerIds.find((id) => offers[id].slugs[locale] === slug);

/** Link target of an offer page in the given language. */
export const offerHref = (id: OfferId, locale: Locale) =>
  ({ pathname: "/offres/[slug]", params: { slug: offerSlug(id, locale) } }) as const;

export const isOfferId = (value: string): value is OfferId => (offerIds as readonly string[]).includes(value);
