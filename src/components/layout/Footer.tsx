import { useLocale, useTranslations } from "next-intl";
import { offerHref, offerIds } from "@/content/offers";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

/** Brand line, then every offer and resource by name: crawlers and visitors reach each page in one click. */
export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const offers = useTranslations("offers.items");
  const locale = useLocale();

  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <Link href="/" className={styles.logo}>
          <Logo />
          DoopDrex
        </Link>
        <p>{t("tagline")}</p>
      </div>
      <nav className={styles.columns} aria-label={t("offersTitle")}>
        <div>
          <p className={styles.heading}>{t("offersTitle")}</p>
          <ul>
            {offerIds.map((id) => (
              <li key={id}>
                <Link href={offerHref(id, locale)}>{offers(`${id}.name`)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.heading}>{t("resourcesTitle")}</p>
          <ul>
            <li><Link href="/guides">{nav("guides")}</Link></li>
            <li><Link href="/glossaire">{nav("glossary")}</Link></li>
            <li><Link href="/realisations">{nav("work")}</Link></li>
          </ul>
        </div>
        <div>
          <p className={styles.heading}>{t("studioTitle")}</p>
          <ul>
            <li><Link href="/a-propos">{nav("about")}</Link></li>
            <li><Link href="/contact">{nav("contact")}</Link></li>
          </ul>
        </div>
      </nav>
      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} DoopDrex. {t("rights")}
        </p>
        <p className={styles.legal}>
          <Link href="/mentions-legales">{t("legal")}</Link>
          <Link href="/confidentialite">{t("privacy")}</Link>
        </p>
      </div>
    </footer>
  );
}
