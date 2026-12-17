import type { Metadata } from "next";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Faq } from "@/components/ui/Faq";
import type { AboutCopy } from "@/content/page-copy";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, faqPage, graph, JsonLd, ORG, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "@/styles/detail.module.css";
import content from "@/styles/content.module.css";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return pageMetadata(locale, "/a-propos", t("title"), t("description"));
}

export default function AboutPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <About />;
}

function About() {
  const locale = useLocale() as Locale;
  const c: AboutCopy = useMessages().about;
  const meta = useTranslations("meta.about");
  const nav = useTranslations("nav");
  const url = absoluteUrl(locale, "/a-propos");

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "AboutPage", mainEntity: ORG }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("about"), url },
          ]),
          faqPage(url, [{ q: c.definition.question, a: c.definition.answer }, ...c.faq.items]),
        )}
      />
      <section className="section page-top">
        <div className={content.split}>
          <div className={content.splitText}>
            <h1 className={`serif ${content.h1}`}>{c.title}</h1>
            <p className={content.answer}>{c.lead}</p>
          </div>
          {/* Identity card: who, how, in which languages */}
          <dl className={content.factGrid}>
            {c.facts.map((f) => (
              <div key={f.label} className="glass">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.definition.question}</h2>
          <p className={styles.lead}>{c.definition.answer}</p>
        </div>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.story.title}</h2>
          <div className={content.prose}>
            {c.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.founder.title}</h2>
          <div className={content.prose}>
            {c.founder.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.principles.title}</h2>
          <div className={styles.cards}>
            {c.principles.items.map((p) => (
              <div key={p.title} className={`glass ${styles.card}`}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq title={c.faq.title} items={c.faq.items} />
      <CtaPanel title={c.cta.title} text={c.cta.text} button={c.cta.button} />
    </>
  );
}
