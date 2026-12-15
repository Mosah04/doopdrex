"use client";

import { usePathname } from "next/navigation";
import { rememberLocale } from "@/i18n/locale-cookie";
import type { Locale } from "@/i18n/routing";
import styles from "./Header.module.css";

type Props = {
  label: string;
  target: Locale;
  /** Path of each page in the current language -> its path in `target`. */
  alternates: Record<string, string>;
};

/** Globe link to the same page in the other language: a plain <a>, so crawlers follow it without a redirect. */
export function LocaleSwitch({ label, target, alternates }: Props) {
  const pathname = usePathname();
  const href = alternates[pathname] ?? (target === "fr" ? "/fr" : "/");

  return (
    <a href={href} hrefLang={target} lang={target} className={styles.iconButton} aria-label={label} title={label} onClick={() => rememberLocale(target)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    </a>
  );
}
