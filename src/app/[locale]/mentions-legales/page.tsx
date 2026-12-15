import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LegalPage } from "@/components/legal/LegalPage";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };
type Section = { title: string; text: string };

/** Date shown as "last updated". Change it whenever the text changes. */
const UPDATED = "2026-12-15";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.legal" });
  return { ...pageMetadata(locale, "/mentions-legales", t("title"), t("description")), robots: { index: false } };
}

export default function NoticePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Notice locale={locale} />;
}

function Notice({ locale }: { locale: Locale }) {
  const t = useTranslations("legal");
  const date = new Date(UPDATED).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });
  return <LegalPage title={t("noticeTitle")} sections={t.raw("notice") as Section[]} updated={t("updated", { date })} />;
}
