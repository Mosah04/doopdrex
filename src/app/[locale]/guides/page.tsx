import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Emphasis } from "@/components/ui/Emphasis";
import { SectionHead } from "@/components/ui/SectionHead";
import { guideHref, guideIds } from "@/content/guides";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, graph, itemList, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import content from "@/styles/content.module.css";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.guides" });
  return pageMetadata(locale, "/guides", t("title"), t("description"));
}

export default function GuidesPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Guides />;
}

function Guides() {
  const locale = useLocale() as Locale;
  const t = useTranslations("guides");
  const meta = useTranslations("meta.guides");
  const nav = useTranslations("nav");
  const home = useTranslations("home");
  const url = absoluteUrl(locale, "/guides");

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "CollectionPage" }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("guides"), url },
          ]),
          itemList(url, guideIds.map((id) => absoluteUrl(locale, guideHref(id, locale))), "#article"),
        )}
      />
      <section className="section page-top">
        <SectionHead as="h1" title={t("indexTitle")} lead={t("indexLead")} />
        <div className={content.list}>
          {guideIds.map((id) => (
            <Link key={id} href={guideHref(id, locale)} className={`glass ${content.cardLink}`}>
              <h2 className="serif">{t(`items.${id}.title`)}</h2>
              <p>{t(`items.${id}.answer`)}</p>
              <span className="link">{t("common.readMore")} →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaPanel
        title={<Emphasis start={home("final.titleStart")} emphasis={home("final.titleEmphasis")} />}
        text={home("final.text")}
        button={home("final.cta")}
      />
    </>
  );
}
