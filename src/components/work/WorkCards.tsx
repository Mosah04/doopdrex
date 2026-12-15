import { useLocale, useTranslations } from "next-intl";
import { workHref, workIds } from "@/content/work";
import { Link } from "@/i18n/navigation";
import { WorkVisual } from "./WorkVisual";
import styles from "./WorkCards.module.css";

/** One delivered project and two demos, side by side. */
export function WorkCards({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const t = useTranslations("work.items");
  const locale = useLocale();

  return (
    <div className={styles.grid}>
      {workIds.map((id) => (
        <Link key={id} href={workHref(id, locale)} className={styles.card}>
          <WorkVisual id={id} />
          <span className={styles.kind}>{t(`${id}.kind`)}</span>
          <Heading className="serif">{t(`${id}.title`)}</Heading>
          <p>{t(`${id}.summary`)}</p>
        </Link>
      ))}
    </div>
  );
}
