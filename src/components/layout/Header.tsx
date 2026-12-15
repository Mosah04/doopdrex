import { useLocale, useTranslations } from "next-intl";
import { allPages } from "@/content/pages";
import type { Locale } from "@/i18n/routing";
import { internalPath, localePath } from "@/lib/metadata";
import { Link } from "@/i18n/navigation";
import { HeaderShell } from "./HeaderShell";
import { LocaleSwitch } from "./LocaleSwitch";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const target: Locale = locale === "fr" ? "en" : "fr";
  // Current path -> same page in the other language, computed on the server for every page.
  // Keyed by both the public and the internal path: the server sees the latter, the browser the former.
  const alternates = Object.fromEntries(
    allPages.flatMap((href) => {
      const other = localePath(target, href);
      return [
        [localePath(locale, href), other],
        [internalPath(locale, href), other],
      ];
    }),
  );

  return (
    <HeaderShell
      openLabel={t("openMenu")}
      closeLabel={t("closeMenu")}
      brand={
        <Link href="/" className={styles.brand}>
          <Logo />
          DoopDrex
        </Link>
      }
      nav={
        <>
          <Link href="/offres">{t("offers")}</Link>
          <Link href="/realisations">{t("work")}</Link>
          <Link href="/guides">{t("guides")}</Link>
          <Link href="/a-propos">{t("about")}</Link>
          <Link href="/contact" className={`btn ${styles.navCta}`}>
            {t("cta")}
          </Link>
        </>
      }
      tools={
        <>
          <LocaleSwitch label={t("switchLanguage")} target={target} alternates={alternates} />
          <ThemeToggle label={t("toggleTheme")} />
          <Link href="/contact" className={`btn ${styles.cta}`}>
            {t("cta")}
          </Link>
        </>
      }
    />
  );
}
