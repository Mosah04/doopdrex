import type { Locale } from "@/i18n/routing";
import type { OfferId } from "./offers";

/** Projects and demos, in display order. `id` is the key of the text in `work.items.<id>`. */
export const workIds = ["plateforme-evenement", "agent-support", "factures"] as const;
export type WorkId = (typeof workIds)[number];

type Work = {
  kind: "delivered" | "demo";
  slugs: Record<Locale, string>;
  /** The offer this project illustrates. */
  offer: OfferId;
};

export const work: Record<WorkId, Work> = {
  "plateforme-evenement": {
    kind: "delivered",
    slugs: { fr: "plateforme-evenement", en: "event-platform" },
    offer: "logiciels-sur-mesure",
  },
  "agent-support": {
    kind: "demo",
    slugs: { fr: "agent-support", en: "support-agent" },
    offer: "agents-ia",
  },
  factures: {
    kind: "demo",
    slugs: { fr: "factures", en: "invoices" },
    offer: "automatisation",
  },
};

export const workSlug = (id: WorkId, locale: Locale) => work[id].slugs[locale];

export const workIdFromSlug = (slug: string, locale: Locale): WorkId | undefined =>
  workIds.find((id) => work[id].slugs[locale] === slug);

export const workHref = (id: WorkId, locale: Locale) =>
  ({ pathname: "/realisations/[slug]", params: { slug: workSlug(id, locale) } }) as const;
