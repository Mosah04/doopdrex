"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hasChosenLocale, rememberLocale } from "@/i18n/locale-cookie";
import type { Locale } from "@/i18n/routing";
import styles from "./LanguageSuggest.module.css";

type Props = {
  /** The language this banner offers, i.e. the other one. Its texts are written in that language. */
  target: Locale;
  current: Locale;
  alternates: Record<string, string>;
  text: string;
  switchLabel: string;
  stayLabel: string;
};

/**
 * Offers the page in the visitor's browser language when it differs from the page's.
 * Rendered only after mount: absent from the served HTML, so crawlers never see it.
 */
export function LanguageSuggest({ target, current, alternates, text, switchLabel, stayLabel }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const preferred = navigator.languages?.[0] ?? navigator.language ?? "";
    // Reading browser-only state after hydration is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(!hasChosenLocale() && preferred.toLowerCase().startsWith(target));
  }, [target]);

  if (!open) return null;

  const href = alternates[pathname] ?? (target === "fr" ? "/fr" : "/");
  return (
    <div className={`glass ${styles.banner}`} role="region" aria-label={text} lang={target}>
      <p>{text}</p>
      <div className={styles.actions}>
        <a href={href} hrefLang={target} className={styles.switch} onClick={() => rememberLocale(target)}>
          {switchLabel}
        </a>
        <button
          type="button"
          className={styles.stay}
          onClick={() => {
            rememberLocale(current);
            setOpen(false);
          }}
        >
          {stayLabel}
        </button>
      </div>
    </div>
  );
}
