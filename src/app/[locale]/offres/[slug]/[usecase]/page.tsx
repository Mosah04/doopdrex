import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { offerHref, offerIdFromSlug, offerSlug } from "@/content/offers";
import type { UseCaseCopy } from "@/content/page-copy";
import { caseFromSlugs, caseHref, caseIds, useCases, caseSlug, type UseCaseId } from "@/content/use-case-pages";
import { workHref } from "@/content/work";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { breadcrumb, faqPage, graph, JsonLd, service, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "@/styles/detail.module.css";
import content from "@/styles/content.module.css";

type Props = { params: Promise<{ locale: Locale; slug: string; usecase: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    caseIds.map((id) => ({ locale, slug: offerSlug(useCases[id].offer, locale), usecase: caseSlug(id, locale) })),
  );
}

function resolveId(slug: string, usecase: string, locale: Locale): UseCaseId | undefined {
  const offer = offerIdFromSlug(slug, locale);
  return offer && caseFromSlugs(offer, usecase, locale);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, usecase } = await params;
  const id = resolveId(slug, usecase, locale);
  if (!id) return {};
  const c: UseCaseCopy = (await getMessages({ locale })).useCasePages[id];
  return pageMetadata(locale, (l) => caseHref(id, l), c.meta.title, c.meta.description);
}

export default function UseCasePage({ params }: Props) {
  const { locale, slug, usecase } = use(params);
  const id = resolveId(slug, usecase, locale);
  if (!id) notFound();
  setRequestLocale(locale);
  return <UseCase id={id} />;
}

function UseCase({ id }: { id: UseCaseId }) {
  const locale = useLocale() as Locale;
  const nav = useTranslations("nav");
  const offers = useTranslations("offers.items");
  const t = useTranslations("useCasePages.common");
  const guidesT = useTranslations("guides.common");
  const c: UseCaseCopy = useMessages().useCasePages[id];
  const { offer, proof } = useCases[id];
  const url = absoluteUrl(locale, caseHref(id, locale));
  const offerUrl = absoluteUrl(locale, offerHref(offer, locale));

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, c.meta.title, c.meta.description, locale, { mainEntity: `${url}#service` }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("offers"), url: absoluteUrl(locale, "/offres") },
            { name: offers(`${offer}.name`), url: offerUrl },
            { name: c.title, url },
          ]),
          service(url, { name: c.title, description: c.meta.description }, [offerUrl]),
          c.faq.length > 0 && faqPage(url, c.faq),
        )}
      />

      <section className="section page-top">
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link href="/offres">{nav("offers")}</Link>
          <span aria-hidden="true">/</span>
          <Link href={offerHref(offer, locale)}>{offers(`${offer}.name`)}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{c.title}</span>
        </nav>
        <h1 className={`serif ${content.h1}`}>{c.title}</h1>
        <p className={content.answer}>{c.answer}</p>
        <p className={content.actions}>
          <Link href={{ pathname: "/contact", query: { offre: offer } }} className="btn btn-lg">
            {c.cta.button}
          </Link>
          {proof && (
            <Link href={workHref(proof, locale)} className="link">
              {t("proofLink")}
            </Link>
          )}
        </p>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.situation.title}</h2>
          <div className={styles.cards}>
            {c.situation.items.map((s) => (
              <div key={s.title} className={`glass ${styles.card}`}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead title={c.howItWorks.title} />
        <ol className={styles.timeline}>
          {c.howItWorks.steps.map((s) => (
            <li key={s} className="glass">
              {s}
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.staysHuman.title}</h2>
          <p className={styles.lead}>{c.staysHuman.text}</p>
        </div>
      </section>

      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.prerequisites.title}</h2>
          <ol className={styles.points}>
            {c.prerequisites.items.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      </section>

      {c.faq.length > 0 && <Faq title={guidesT("faqTitle")} items={c.faq} />}

      <section className="section">
        <Link href={offerHref(offer, locale)} className={`glass ${styles.offerLink}`}>
          <span className="serif">{offers(`${offer}.name`)}</span>
          <span>{offers(`${offer}.promise`)}</span>
        </Link>
      </section>

      <CtaPanel size="medium" title={c.cta.title} text={c.cta.text} button={c.cta.button} query={{ offre: offer }} />
    </>
  );
}
