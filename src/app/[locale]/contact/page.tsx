import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHead } from "@/components/ui/SectionHead";
import { site } from "@/config/site";
import { isOfferId, offerIds, type OfferId } from "@/content/offers";
import { work, workIds, type WorkId } from "@/content/work";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, graph, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import detail from "@/styles/detail.module.css";
import styles from "./contact.module.css";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ offre?: string; demo?: string }>;
};

/** Language names stay in their own language. */
const LANGUAGES: [string, string][] = [
  ["fr", "Français"],
  ["en", "English"],
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return pageMetadata(locale, "/contact", t("title"), t("description"));
}

export default function ContactPage({ params, searchParams }: Props) {
  const { locale } = use(params);
  const query = use(searchParams);
  setRequestLocale(locale);

  // Pre-select the offer the visitor came from (an offer page or a demo).
  const demo = workIds.find((id) => id === query.demo) as WorkId | undefined;
  const offer: OfferId | undefined = query.offre && isOfferId(query.offre) ? query.offre : demo ? work[demo].offer : undefined;
  const source = demo ? `demo:${demo}` : offer ? `offer:${offer}` : undefined;

  return <Contact locale={locale} offer={offer} source={source} />;
}

function Contact({ locale, offer, source }: { locale: Locale; offer?: OfferId; source?: string }) {
  const t = useTranslations("contact");
  const offers = useTranslations("offers.items");
  const meta = useTranslations("meta.contact");
  const nav = useTranslations("nav");
  const url = absoluteUrl(locale, "/contact");

  const booking = site.bookingUrl && (
    <div className={styles.booking}>
      <p className={styles.bookingTitle}>{t("booking.title")}</p>
      <p>{t("booking.text")}</p>
      <a className="btn" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
        {t("booking.button")}
      </a>
    </div>
  );

  return (
    <section className="section page-top">
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "ContactPage" }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("contact"), url },
          ]),
        )}
      />
      <SectionHead as="h1" title={t("title")} lead={t("lead")} />
      <div className={styles.grid}>
        <div>
          <h2 className={`serif ${styles.h2}`}>{t("expect.title")}</h2>
          <ol className={detail.points}>
            {(t.raw("expect.points") as string[]).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          {booking}
        </div>
        <div>
          <ContactForm
            locale={locale}
            source={source}
            defaultOffer={offer && offers(`${offer}.name`)}
            offers={offerIds.map((id) => [id, offers(`${id}.name`)])}
            languages={LANGUAGES}
            labels={{
              name: t("form.name"),
              email: t("form.email"),
              company: t("form.company"),
              offer: t("form.offer"),
              offerUnsure: t("form.offerUnsure"),
              country: t("form.country"),
              language: t("form.language"),
              optional: t("form.optional"),
              message: t("form.message"),
              messagePlaceholder: t("form.messagePlaceholder"),
              submit: t("form.submit"),
              sending: t("form.sending"),
              success: t("form.success"),
              error: t("form.error"),
              required: t("form.required"),
              invalidEmail: t("form.invalidEmail"),
            }}
            privacy={t.rich("form.privacy", {
              link: (chunks) => <Link href="/confidentialite">{chunks}</Link>,
            })}
            after={booking}
          />
          {site.email && (
            <p className={styles.alt}>
              {t.rich("alternative", {
                email: site.email,
                mail: (chunks) => (
                  <a className="link" href={`mailto:${site.email}`}>
                    {chunks}
                  </a>
                ),
              })}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
