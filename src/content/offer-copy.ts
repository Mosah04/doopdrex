/** Shape of `offers.items.<id>` in messages/{locale}.json. Optional sections vary per offer. */
import type { FaqItem } from "@/components/ui/Faq";

type Item = { title: string; text: string };

export type OfferCopy = {
  name: string;
  promise: string;
  summary: string;
  meta: { title: string; description: string };
  /** Generic service name and audience, for structured data. */
  serviceType?: string;
  audienceType?: string;
  /** Direct answer to "What is …?", shown under the hero. */
  definition?: { question: string; answer: string };
  hero: { title: string; lead: string; audience: string; assurances: string[] };
  symptoms: { title: string; items: Item[] };
  cost: { title: string; text: string; hoursLabel: string };
  outcomes: { title: string; items: { before: string; after: string }[]; measure: string };
  useCases: { title: string; items: (Item & { usecase?: string })[] };
  proof?: { text: string; notice: string[] };
  deliverables: { title: string; items: Item[] };
  process: { title: string; steps: (Item & { youProvide: string })[] };
  fit: { title: string; forYouTitle: string; forYou: string[]; notForYouTitle: string; notForYou: string[] };
  comparison?: { title: string; columns: string[]; rows: { criterion: string; values: string[] }[] };
  riskReversal: { title: string; items: Item[] };
  faq: { title: string; items: FaqItem[] };
  related: { title: string };
  cta: { title: string; text: string; button: string; microcopy: string };
};
