import type { Comparison } from "@/components/ui/ComparisonTable";
import type { FaqItem } from "@/components/ui/Faq";

/** Shapes of the new namespaces in messages/{locale}.json. */
type Item = { title: string; text: string };
type Cta = { title: string; text: string; button: string };
type Meta = { title: string; description: string };

export type GuideCopy = {
  meta: Meta;
  title: string;
  answer: string;
  takeaways: string[];
  sections: { title: string; answer: string; paragraphs: string[]; list?: string[] }[];
  table?: Comparison;
  faq: FaqItem[];
  cta: Cta;
};

export type UseCaseCopy = {
  meta: Meta;
  title: string;
  answer: string;
  situation: { title: string; items: Item[] };
  howItWorks: { title: string; steps: string[] };
  staysHuman: { title: string; text: string };
  prerequisites: { title: string; items: string[] };
  faq: FaqItem[];
  cta: Cta;
};

export type GlossaryTerm = { id: string; term: string; definition: string; text: string; offer: string | null };

export type AboutCopy = {
  title: string;
  lead: string;
  definition: { question: string; answer: string };
  facts: { label: string; value: string }[];
  story: { title: string; paragraphs: string[] };
  founder: { title: string; paragraphs: string[] };
  principles: { title: string; items: Item[] };
  faq: { title: string; items: FaqItem[] };
  cta: Cta;
};
