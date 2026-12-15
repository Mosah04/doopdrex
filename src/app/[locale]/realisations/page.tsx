import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Emphasis } from "@/components/ui/Emphasis";
import { SectionHead } from "@/components/ui/SectionHead";
import { WorkCards } from "@/components/work/WorkCards";
import type { Locale } from "@/i18n/routing";
import { workHref, workIds } from "@/content/work";
import { breadcrumb, graph, itemList, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.work" });
  return pageMetadata(locale, "/realisations", t("title"), t("description"));
}

export default function WorkPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Work />;
}

function Work() {
  const t = useTranslations("work");
  const home = useTranslations("home");
  const meta = useTranslations("meta.work");
  const nav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const url = absoluteUrl(locale, "/realisations");
  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "CollectionPage" }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("work"), url },
          ]),
          itemList(url, workIds.map((id) => absoluteUrl(locale, workHref(id, locale))), "#work"),
        )}
      />
      <section className="section page-top">
        <SectionHead as="h1" title={t("indexTitle")} lead={t("indexLead")} />
        <WorkCards headingLevel="h2" />
      </section>
      <CtaPanel
        title={<Emphasis start={home("final.titleStart")} emphasis={home("final.titleEmphasis")} />}
        text={home("final.text")}
        button={home("final.cta")}
      />
    </>
  );
}
