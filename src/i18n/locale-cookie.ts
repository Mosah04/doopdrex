/** Remembers an explicit language choice (globe or suggestion banner). Never set on a plain visit. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Stores the visitor's choice for a year. Client-side only. */
export function rememberLocale(locale: string) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}

/** Whether the visitor already picked a language. Client-side only. */
export const hasChosenLocale = () => document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
