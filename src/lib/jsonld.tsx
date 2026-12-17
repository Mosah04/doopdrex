import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

/**
 * Structured data as one linked graph: every page points to the same Organization
 * and WebSite by @id, so search and AI engines see a single, consistent entity.
 * No reviews, ratings or prices: the site shows none.
 */

export const ORG = `${site.url}/#organization`;
const WEBSITE = `${site.url}/#website`;
export const FOUNDER = `${site.url}/#founder`;
const ref = (id: string) => ({ "@id": id });
type Node = Record<string, unknown>;

export function JsonLd({ data }: { data: Node }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const graph = (...nodes: (Node | false | undefined)[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean),
});

/** The studio and the site, rendered once in the layout. */
export function siteNodes(o: { description: string; contactUrl: string; knowsAbout: string[]; services: string[] }): Node[] {
  return [
    {
      "@type": "Organization",
      "@id": ORG,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
      description: o.description,
      knowsAbout: o.knowsAbout,
      areaServed: "Worldwide",
      availableLanguage: [
        { "@type": "Language", name: "French", alternateName: "fr" },
        { "@type": "Language", name: "English", alternateName: "en" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url: o.contactUrl,
        availableLanguage: ["French", "English"],
        ...(site.email && { email: site.email }),
      },
      ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
      founder: ref(FOUNDER),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: site.name,
        itemListElement: o.services.map((url) => ({ "@type": "Offer", itemOffered: ref(`${url}#service`) })),
      },
    },
    { "@type": "Person", "@id": FOUNDER, name: site.founder, jobTitle: "Founder", url: `${site.url}/about`, worksFor: ref(ORG) },
    { "@type": "WebSite", "@id": WEBSITE, url: site.url, name: site.name, inLanguage: ["fr", "en"], publisher: ref(ORG) },
  ];
}

export function webPage(
  url: string,
  name: string,
  description: string,
  locale: Locale,
  o: { type?: string; breadcrumb?: boolean; mainEntity?: string } = {},
): Node {
  return {
    "@type": o.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: ref(WEBSITE),
    about: ref(ORG),
    ...(o.breadcrumb !== false && { breadcrumb: ref(`${url}#breadcrumb`) }),
    ...(o.mainEntity && { mainEntity: ref(o.mainEntity) }),
  };
}

export function breadcrumb(url: string, items: { name: string; url: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function service(
  url: string,
  c: { name: string; serviceType?: string; description: string; audienceType?: string },
  related: string[],
): Node {
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: c.name,
    ...(c.serviceType && { serviceType: c.serviceType }),
    description: c.description,
    provider: ref(ORG),
    areaServed: "Worldwide",
    availableLanguage: ["fr", "en"],
    ...(c.audienceType && { audience: { "@type": "BusinessAudience", audienceType: c.audienceType } }),
    ...(related.length > 0 && { isRelatedTo: related.map((u) => ref(`${u}#service`)) }),
  };
}

export function faqPage(url: string, items: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    isPartOf: ref(`${url}#webpage`),
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function itemList(url: string, urls: string[], suffix: string): Node {
  return {
    "@type": "ItemList",
    "@id": `${url}#list`,
    itemListElement: urls.map((u, i) => ({ "@type": "ListItem", position: i + 1, item: ref(`${u}${suffix}`) })),
  };
}

export function creativeWork(url: string, name: string, description: string, aboutService?: string): Node {
  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name,
    description,
    creator: ref(ORG),
    ...(aboutService && { about: ref(`${aboutService}#service`) }),
  };
}

export function article(
  url: string,
  o: { headline: string; description: string; locale: Locale; published: string; updated: string; aboutService?: string },
): Node {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: o.headline,
    description: o.description,
    inLanguage: o.locale,
    datePublished: o.published,
    dateModified: o.updated,
    author: ref(FOUNDER),
    publisher: ref(ORG),
    mainEntityOfPage: ref(`${url}#webpage`),
    ...(o.aboutService && { about: ref(`${o.aboutService}#service`) }),
  };
}

export function definedTermSet(url: string, name: string, terms: { id: string; term: string; definition: string }[]): Node {
  return {
    "@type": "DefinedTermSet",
    "@id": `${url}#terms`,
    name,
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.id}`,
      name: t.term,
      description: t.definition,
      inDefinedTermSet: ref(`${url}#terms`),
    })),
  };
}
