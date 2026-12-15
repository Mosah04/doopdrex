import type { Locale } from "@/i18n/routing";
import { offerSlug, type OfferId } from "./offers";
import type { WorkId } from "./work";

/** Use-case pages under an offer. `id` is the key of the text in `useCasePages.<id>`. */
export const caseIds = ["support-client", "factures-fournisseurs"] as const;
export type UseCaseId = (typeof caseIds)[number];

type UseCase = { offer: OfferId; slugs: Record<Locale, string>; proof?: WorkId };

export const useCases: Record<UseCaseId, UseCase> = {
  "support-client": { offer: "agents-ia", slugs: { fr: "support-client", en: "customer-support" }, proof: "agent-support" },
  "factures-fournisseurs": {
    offer: "automatisation",
    slugs: { fr: "factures-fournisseurs", en: "supplier-invoices" },
    proof: "factures",
  },
};

export const caseSlug = (id: UseCaseId, locale: Locale) => useCases[id].slugs[locale];
export const isUseCaseId = (id: string): id is UseCaseId => (caseIds as readonly string[]).includes(id);
export const caseFromSlugs = (offer: OfferId, slug: string, locale: Locale): UseCaseId | undefined =>
  caseIds.find((id) => useCases[id].offer === offer && useCases[id].slugs[locale] === slug);
export const caseHref = (id: UseCaseId, locale: Locale) =>
  ({
    pathname: "/offres/[slug]/[usecase]",
    params: { slug: offerSlug(useCases[id].offer, locale), usecase: caseSlug(id, locale) },
  }) as const;
