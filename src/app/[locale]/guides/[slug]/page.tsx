import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useFormatter, useLocale, useMessages, useTranslations } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { guideHref, guideIdFromSlug, guideIds, guides, guideSlug, type GuideId } from "@/content/guides";
import { offerHref } from "@/content/offers";
import type { GuideCopy } from "@/content/page-copy";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { article, breadcrumb, faqPage, graph, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "@/styles/detail.module.css";
import content from "@/styles/content.module.css";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => guideIds.map((id) => ({ locale, slug: guideSlug(id, locale) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = guideIdFromSlug(slug, locale);
  if (!id) return {};
  const c: GuideCopy = (await getMessages({ locale })).guides.items[id];
  return pageMetadata(locale, (l) => guideHref(id, l), c.meta.title, c.meta.description);
}

export default function GuidePage({ params }: Props) {
  const { locale, slug } = use(params);
  const id = guideIdFromSlug(slug, locale);
  if (!id) notFound();
  setRequestLocale(locale);
  return <Guide id={id} />;
}

function Guide({ id }: { id: GuideId }) {
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const t = useTranslations("guides.common");
  const nav = useTranslations("nav");
  const offers = useTranslations("offers.items");
  const c: GuideCopy = useMessages().guides.items[id];
  const { offer, published, updated } = guides[id];
  const url = absoluteUrl(locale, guideHref(id, locale));
  const offerUrl = absoluteUrl(locale, offerHref(offer, locale));

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, c.meta.title, c.meta.description, locale, { mainEntity: `${url}#article` }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("guides"), url: absoluteUrl(locale, "/guides") },
            { name: c.title, url },
          ]),
          article(url, { headline: c.title, description: c.meta.description, locale, published, updated, aboutService: offerUrl }),
          c.faq.length > 0 && faqPage(url, c.faq),
        )}
      />

      <article>
        <section className="section page-top">
          <nav className={styles.crumb} aria-label="Breadcrumb">
            <Link href="/guides">{nav("guides")}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.title}</span>
          </nav>
          <h1 className={`serif ${content.h1}`}>
            {c.title}
          </h1>
          <p className={content.answer}>{c.answer}</p>
          <p className={content.meta}>
            {t("byline")} · <time dateTime={updated}>{t("updated", { date: format.dateTime(new Date(updated), { dateStyle: "long" }) })}</time>
          </p>
        </section>

        <section className="section">
          <div className={`glass ${content.takeaways}`}>
            <h2>{t("takeawaysTitle")}</h2>
            <ul>
              {c.takeaways.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        </section>

        {c.sections.map((s) => (
          <section key={s.title} className="section">
            <div className={styles.block}>
              <h2 className="serif">{s.title}</h2>
              <div className={content.prose}>
                <p>{s.answer}</p>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        ))}

        {c.table && <ComparisonTable {...c.table} />}
        {c.faq.length > 0 && <Faq title={t("faqTitle")} items={c.faq} />}
      </article>

      <section className="section">
        <SectionHead title={t("relatedTitle")} />
        <Link href={offerHref(offer, locale)} className={`glass ${styles.offerLink}`}>
          <span className="serif">{offers(`${offer}.name`)}</span>
          <span>{offers(`${offer}.promise`)}</span>
        </Link>
      </section>

      <CtaPanel size="medium" title={c.cta.title} text={c.cta.text} button={c.cta.button} query={{ offre: offer }} />
    </>
  );
}
