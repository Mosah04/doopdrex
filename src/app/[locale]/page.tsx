import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Method } from "@/components/home/Method";
import { OffersList } from "@/components/home/OffersList";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Emphasis } from "@/components/ui/Emphasis";
import { Faq, type FaqItem } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { WorkCards } from "@/components/work/WorkCards";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { faqPage, graph, JsonLd, ORG, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return pageMetadata(locale, "/", t("title"), t("description"));
}

export default function HomePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");
  const meta = useTranslations("meta.home");
  const faq = t.raw("faq.items") as FaqItem[];
  const url = absoluteUrl(locale, "/");

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { breadcrumb: false, mainEntity: ORG }),
          faqPage(url, faq),
        )}
      />
      <Hero />
      <Manifesto lines={t.raw("manifesto") as string[]} />

      <section className="section" id="offres">
        <SectionHead title={t("offers.title")} lead={t("offers.lead")} />
        <OffersList />
      </section>

      <section className="section" id="realisations">
        <SectionHead title={t("work.title")} lead={t("work.lead")} />
        <WorkCards />
        <p className="more">
          <Link href="/realisations" className="link">
            {t("work.more")}
          </Link>
        </p>
      </section>

      <Method />
      <Faq id="questions" title={t("faq.title")} items={faq} />
      <CtaPanel
        title={<Emphasis start={t("final.titleStart")} emphasis={t("final.titleEmphasis")} />}
        text={t("final.text")}
        button={t("final.cta")}
      />
    </>
  );
}
