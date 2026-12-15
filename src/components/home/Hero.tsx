import { useLocale, useTranslations } from "next-intl";
import { Emphasis } from "@/components/ui/Emphasis";
import { offerHref, offerIds } from "@/content/offers";
import { Link } from "@/i18n/navigation";
import { FlowCanvas } from "./FlowCanvas";
import styles from "./Hero.module.css";

export function Hero() {
  const t = useTranslations("home");
  const offers = useTranslations("offers.items");
  const nav = useTranslations("nav");
  const locale = useLocale();

  return (
    <div className={styles.hero}>
      <FlowCanvas className={styles.canvas} />
      <div className={styles.over}>
        <h1 className={`serif ${styles.title}`}>
          <Emphasis start={t("hero.titleStart")} emphasis={t("hero.titleEmphasis")} end={t("hero.titleEnd")} breakAfterStart />
        </h1>
        <div className={styles.pills}>
          {offerIds.slice(0, 4).map((id) => (
            <Link key={id} href={offerHref(id, locale)}>
              {offers(`${id}.name`)}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
          <Link href="/realisations">
            {t("hero.pillsWork")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className={`glass ${styles.intro}`}>
          {t("hero.intro")}
          <br />
          <Link href="/offres" className="link">
            {t("hero.introLink")}
          </Link>
        </p>
        <Link href="/contact" className={`btn btn-lg ${styles.mobileCta}`}>
          {nav("cta")}
        </Link>
      </div>
      <span className={styles.scroll} aria-hidden="true">
        {t("hero.scroll")} ↓
      </span>
    </div>
  );
}
