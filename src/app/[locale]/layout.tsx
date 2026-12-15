import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Ambient } from "@/components/layout/Ambient";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LanguageSuggest } from "@/components/layout/LanguageSuggest";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import { offerHref, offerIds } from "@/content/offers";
import { graph, JsonLd, siteNodes } from "@/lib/jsonld";
import { alternatePaths, otherLocale } from "@/lib/alternates";
import { absoluteUrl } from "@/lib/metadata";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

/** Only the known languages exist: anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07050a" },
    { media: "(prefers-color-scheme: light)", color: "#f3f0ea" },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: t("home.title"),
    description: t("home.description"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  const meta = await getTranslations({ locale, namespace: "meta.home" });
  const offerItems = (await getMessages({ locale })).offers.items;
  // The suggestion speaks the visitor's language, i.e. the other one.
  const target = otherLocale(locale);
  const suggest = await getTranslations({ locale: target, namespace: "suggest" });
  const studio = siteNodes({
    description: meta("description"),
    contactUrl: absoluteUrl(locale, "/contact"),
    knowsAbout: offerIds.map((id) => offerItems[id].serviceType ?? offerItems[id].name),
    services: offerIds.map((id) => absoluteUrl(locale, offerHref(id, locale))),
  });

  return (
    <html lang={locale} data-theme="dark" className={`${inter.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <JsonLd data={graph(...studio)} />
      </head>
      <body>
        {/* Client components here only need the locale; text is passed down as props. */}
        <NextIntlClientProvider messages={null}>
          <a href="#main" className="skip">
            {t("skipToContent")}
          </a>
          <Ambient />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <LanguageSuggest
            target={target}
            current={locale}
            alternates={alternatePaths(locale)}
            text={suggest("text")}
            switchLabel={suggest("switch")}
            stayLabel={suggest("stay")}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
