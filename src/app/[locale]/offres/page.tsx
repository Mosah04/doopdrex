import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { OffersList } from "@/components/home/OffersList";
import { OfferVisual } from "@/components/offers/OfferVisual";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Emphasis } from "@/components/ui/Emphasis";
import { SectionHead } from "@/components/ui/SectionHead";
import { complementIds, flagshipIds, isOfferId, offerHref, offerIds } from "@/content/offers";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, graph, itemList, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "./offers.module.css";

type Props = { params: Promise<{ locale: Locale }> };
type Choice = { question: string; answer: string; slug: string };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.offers" });
  return pageMetadata(locale, "/offres", t("title"), t("description"));
}

export default function OffersPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Offers />;
}

function Offers() {
  const locale = useLocale() as Locale;
  const meta = useTranslations("meta.offers");
  const nav = useTranslations("nav");
  const url = absoluteUrl(locale, "/offres");
  const t = useTranslations("offers");
  const home = useTranslations("home");
  const choices = t.raw("chooser.items") as Choice[];

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "CollectionPage" }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("offers"), url },
          ]),
          itemList(url, offerIds.map((id) => absoluteUrl(locale, offerHref(id, locale))), "#service"),
        )}
      />
      <section className="section page-top">
        <div className={styles.top}>
          <div className={styles.topText}>
            <h1 className="serif">{t("indexTitle")}</h1>
            <p>{t("indexLead")}</p>
          </div>
          {/* The two flagships, previewed: same visuals as their pages */}
          <div className={styles.stack}>
            <OfferVisual id="logiciels-sur-mesure" variant="thumb" />
            <OfferVisual id="agents-ia" variant="thumb" />
          </div>
        </div>
        <OffersList ids={flagshipIds} headingLevel="h2" />
      </section>

      {/* Help the visitor pick where to start */}
      <section className="section">
        <SectionHead title={t("chooser.title")} lead={t("chooser.lead")} />
        <div className={styles.chooser}>
          {choices.map((c) =>
            isOfferId(c.slug) ? (
              <Link key={c.slug} href={offerHref(c.slug, locale)} className={`glass ${styles.choice}`}>
                <p className={styles.question}>{c.question}</p>
                <p>{c.answer}</p>
                <span className="serif">{t(`items.${c.slug}.name`)} →</span>
              </Link>
            ) : null,
          )}
        </div>
      </section>

      <section className="section">
        <SectionHead title={t("complementsTitle")} />
        <OffersList ids={complementIds} headingLevel="h3" start={flagshipIds.length} />
      </section>

      <CtaPanel
        title={<Emphasis start={home("final.titleStart")} emphasis={home("final.titleEmphasis")} />}
        text={home("final.text")}
        button={home("final.cta")}
      />
    </>
  );
}
