import { useLocale } from "next-intl";
import { guideHref, isGuideId } from "@/content/guides";
import { isOfferId, offerHref } from "@/content/offers";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import styles from "./Faq.module.css";

/** `link` points the answer to the page that covers it in depth (internal linking). */
export type FaqItem = { q: string; a: string; link?: { href: string; id: string; label: string } };

type Props = { title: string; items: FaqItem[]; id?: string };

function target(link: NonNullable<FaqItem["link"]>, locale: Locale) {
  if (link.href === "offer" && isOfferId(link.id)) return offerHref(link.id, locale);
  if (link.href === "guide" && isGuideId(link.id)) return guideHref(link.id, locale);
  return undefined;
}

/** Questions on the right, sticky title on the left. Native <details>: works without JavaScript. */
export function Faq({ title, items, id }: Props) {
  const locale = useLocale() as Locale;
  return (
    <section className="section" id={id}>
      <div className={styles.grid}>
        <h2 className={`serif ${styles.title}`}>{title}</h2>
        <div className={`glass ${styles.list}`}>
          {items.map((item, i) => {
            const href = item.link && target(item.link, locale);
            return (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
                {href && item.link && (
                  <p className={styles.more}>
                    <Link href={href} className="link">
                      {item.link.label} →
                    </Link>
                  </p>
                )}
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
