import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { BookingDialog } from "@/components/contact/BookingDialog";
import { CallVisual } from "@/components/contact/CallVisual";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/config/site";
import { isOfferId, offerIds, type OfferId } from "@/content/offers";
import { work, workIds, type WorkId } from "@/content/work";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumb, graph, JsonLd, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "./contact.module.css";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ offre?: string; demo?: string }>;
};

/** Language names stay in their own language. */
const LANGUAGES: [Locale, string][] = [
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

  return <Contact locale={locale} offer={offer} demo={demo} source={source} />;
}

function Contact({ locale, offer, demo, source }: { locale: Locale; offer?: OfferId; demo?: WorkId; source?: string }) {
  const t = useTranslations("contact");
  const offers = useTranslations("offers.items");
  const works = useTranslations("work.items");
  const meta = useTranslations("meta.contact");
  const nav = useTranslations("nav");
  const url = absoluteUrl(locale, "/contact");

  // Carry the offer or demo the visitor came from into the booking notes, as the form does.
  const notes = [
    offer && `${t("booking.offerNote")} ${offers(`${offer}.name`)}`,
    demo && `${t("booking.demoNote")} ${works(`${demo}.title`)}`,
  ].filter(Boolean);
  /** Booking button for the event held in the given language. */
  const booking = (language: Locale) => {
    const bookingUrl = new URL(site.bookingUrls[language]);
    if (notes.length) bookingUrl.searchParams.set("notes", notes.join("\n"));
    return (
      <BookingDialog
        url={bookingUrl.toString()}
        labels={{
          button: t("booking.button"),
          title: t("booking.title"),
          newTab: t("booking.newTab"),
          close: t("booking.close"),
          loading: t("booking.loading"),
        }}
      />
    );
  };

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, meta("title"), meta("description"), locale, { type: "ContactPage" }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("contact"), url },
          ]),
        )}
      />
      <section className={`section page-top ${styles.top}`}>
        <div className={`${styles.axis} ${styles.hero}`}>
          <div>
            <h1 className={`serif ${styles.h1}`}>{t("title")}</h1>
            <p className={styles.lead}>{t("lead")}</p>
            <div className={styles.cta}>{booking(locale)}</div>
          </div>
          <CallVisual
            labels={{
              title: t("visual.title"),
              tag: t("visual.tag"),
              steps: t.raw("visual.steps") as string[],
              link: t("visual.link"),
              noteTitle: t("visual.noteTitle"),
              note: t("visual.note"),
            }}
          />
        </div>
      </section>

      <section className="section">
        <h2 className={`serif ${styles.h2}`}>{t("expect.title")}</h2>
        <ol className={styles.steps}>
          {(t.raw("expect.points") as { title: string; text: string }[]).map((p, i) => (
            <li key={p.title}>
              <span className={`serif ${styles.num}`} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`section ${styles.last}`}>
        <div className={styles.axis}>
          <div className={styles.aside}>
            <h2 className={`serif ${styles.h2}`}>{t("write.title")}</h2>
            <p>{t("write.text")}</p>
            {site.email && (
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            )}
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
                more: t("form.more"),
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
              after={Object.fromEntries(
                LANGUAGES.map(([code, name]) => [
                  name,
                  <div key={code} className={styles.after}>
                    <p>{t("booking.after")}</p>
                    {booking(code)}
                  </div>,
                ]),
              )}
            />
          </div>
        </div>
      </section>
    </>
  );
}
