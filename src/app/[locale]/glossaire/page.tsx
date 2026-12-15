import type { Metadata } from "next";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Emphasis } from "@/components/ui/Emphasis";
import { SectionHead } from "@/components/ui/SectionHead";
import { isOfferId, offerHref } from "@/content/offers";
import type { GlossaryTerm } from "@/content/page-copy";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, definedTermSet, graph, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import content from "@/styles/content.module.css";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.glossary" });
  return pageMetadata(locale, "/glossaire", t("title"), t("description"));
}

export default function GlossaryPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Glossary />;
}

function Glossary() {
  const locale = useLocale() as Locale;
  const t = useTranslations("glossary");
  const meta = useTranslations("meta.glossary");
  const nav = useTranslations("nav");
  const home = useTranslations("home");
  const terms: GlossaryTerm[] = useMessages().glossary.terms;
  const url = absoluteUrl(locale, "/glossaire");

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("glossary"), url },
          ]),
          definedTermSet(url, t("title"), terms),
        )}
      />
      <section className="section page-top">
        <SectionHead as="h1" title={t("title")} lead={t("lead")} />
        {/* Stable anchors (#agent-ia…) so answers can point to a single term. */}
        <dl className={content.terms}>
          {terms.map((term) => (
            <div key={term.id} id={term.id} className={content.term}>
              <dt className="serif">{term.term}</dt>
              <dd>
                <p>{term.definition}</p>
                <p>{term.text}</p>
                {term.offer && isOfferId(term.offer) && (
                  <p>
                    <Link href={offerHref(term.offer, locale)} className="link">
                      {t("offerLink")} →
                    </Link>
                  </p>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <CtaPanel
        title={<Emphasis start={home("final.titleStart")} emphasis={home("final.titleEmphasis")} />}
        text={home("final.text")}
        button={home("final.cta")}
      />
    </>
  );
}
