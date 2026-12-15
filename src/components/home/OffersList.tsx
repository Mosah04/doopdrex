import { useLocale, useTranslations } from "next-intl";
import { offerHref, offerIds, offers, type OfferId } from "@/content/offers";
import { Link } from "@/i18n/navigation";
import styles from "./OffersList.module.css";

type Props = { ids?: readonly OfferId[]; headingLevel?: "h2" | "h3"; start?: number };

/** Editorial list of offers; each row opens its detail page. */
export function OffersList({ ids = offerIds, headingLevel: Heading = "h3", start = 0 }: Props) {
  const t = useTranslations("offers.items");
  const home = useTranslations("home");
  const locale = useLocale();

  return (
    <ul className={styles.list}>
      {ids.map((id, i) => (
        <li key={id}>
          <Link href={offerHref(id, locale)} className={styles.offer}>
            <span className={styles.n}>{String(start + i + 1).padStart(2, "0")}</span>
            <div className={styles.title}>
              <Heading className="serif">{t(`${id}.name`)}</Heading>
              {offers[id].tier === "flagship" && <sup>{home("offers.flagship")}</sup>}
            </div>
            <p>
              <b>{t(`${id}.promise`)}</b>
              {t(`${id}.summary`)}
            </p>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
