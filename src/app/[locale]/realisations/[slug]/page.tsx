import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { SectionHead } from "@/components/ui/SectionHead";
import { WorkVisual } from "@/components/work/WorkVisual";
import { offerHref } from "@/content/offers";
import { work, workHref, workIdFromSlug, workIds, workSlug, type WorkId } from "@/content/work";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { breadcrumb, creativeWork, graph, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "@/styles/detail.module.css";

type Props = { params: Promise<{ locale: Locale; slug: string }> };
type Fact = { label: string; value: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => workIds.map((id) => ({ locale, slug: workSlug(id, locale) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = workIdFromSlug(slug, locale);
  if (!id) return {};
  const t = await getTranslations({ locale, namespace: "work.items" });
  return pageMetadata(locale, (l) => workHref(id, l), t(`${id}.title`), t(`${id}.metaDescription`));
}

export default function WorkDetailPage({ params }: Props) {
  const { locale, slug } = use(params);
  const id = workIdFromSlug(slug, locale);
  if (!id) notFound();
  setRequestLocale(locale);
  return <WorkDetail id={id} />;
}

function WorkDetail({ id }: { id: WorkId }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("work");
  const nav = useTranslations("nav");
  const offersT = useTranslations("offers");
  const delivered = useTranslations("work.items.plateforme-evenement");
  const { offer, kind } = work[id];
  const query: Record<string, string> = kind === "demo" ? { demo: id } : { offre: offer };
  const url = absoluteUrl(locale, workHref(id, locale));
  const title = t(`items.${id}.title`);
  const summary = t(`items.${id}.summary`);

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, title, summary, locale, { mainEntity: `${url}#work` }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("work"), url: absoluteUrl(locale, "/realisations") },
            { name: title, url },
          ]),
          creativeWork(url, title, summary, absoluteUrl(locale, offerHref(offer, locale))),
        )}
      />
      <section className="section page-top">
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link href="/realisations">{nav("work")}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t(`items.${id}.title`)}</span>
        </nav>
        <p className={styles.kind}>
          {t(`items.${id}.kind`)}
          {kind === "demo" && ` · ${offersT("common.demoLabel")}`}
        </p>
        <SectionHead as="h1" title={t(`items.${id}.title`)} lead={t(`items.${id}.summary`)} />
        <WorkVisual id={id} large />
      </section>

      {id === "plateforme-evenement" ? (
        <>
          <section className="section">
            <div className={styles.facts}>
              {(delivered.raw("facts") as Fact[]).map((f) => (
                <div key={f.label} className={`glass ${styles.fact}`}>
                  <span>{f.label}</span>
                  {f.value}
                </div>
              ))}
            </div>
          </section>
          <section className="section">
            <div className={styles.block}>
              <h2 className="serif">{delivered("context.title")}</h2>
              <p className={styles.lead}>{delivered("context.text")}</p>
            </div>
          </section>
          {(["challenge", "solution", "result"] as const).map((part) => (
            <section key={part} className="section">
              <div className={styles.block}>
                <h2 className="serif">{delivered(`${part}.title`)}</h2>
                <ol className={styles.points}>
                  {(delivered.raw(`${part}.points`) as string[]).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
            </section>
          ))}
        </>
      ) : (
        <section className="section">
          <ol className={styles.timeline}>
            {(t.raw(`items.${id}.steps`) as string[]).map((step) => (
              <li key={step} className="glass">
                {step}
              </li>
            ))}
          </ol>
          <Link href={{ pathname: "/contact", query }} className={`btn btn-lg ${styles.demoCta}`}>
            {t("demoCta")}
          </Link>
        </section>
      )}

      {/* Bridge from the proof to the offer it illustrates */}
      <section className="section">
        <Link href={offerHref(offer, locale)} className={`glass ${styles.offerLink}`}>
          <span className={styles.kind}>{t("relatedOffer")}</span>
          <span className="serif">{offersT(`items.${offer}.name`)}</span>
          <span>{offersT(`items.${offer}.promise`)}</span>
        </Link>
      </section>

      <CtaPanel
        size="medium"
        title={t(`items.${id}.cta.title`)}
        text={t(`items.${id}.cta.text`)}
        button={t(`items.${id}.cta.button`)}
        query={query}
      />
    </>
  );
}
