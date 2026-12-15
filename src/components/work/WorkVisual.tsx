import { useTranslations } from "next-intl";
import type { WorkId } from "@/content/work";
import styles from "./WorkVisual.module.css";

type Row = [string, string, string];

/** Small, stylised screen of each project, inside a glass frame. */
export function WorkVisual({ id, large = false }: { id: WorkId; large?: boolean }) {
  const t = useTranslations("work.visuals");

  let screen;
  if (id === "agent-support") {
    const done = t.raw("support.done") as string[];
    screen = (
      <div className={styles.mini}>
        <div className={styles.top}>
          <span>{t("support.title")}</span>
          <span className="muted">{t("support.time")}</span>
        </div>
        <div className={styles.bubble}>{t("support.message")}</div>
        {done.map((line) => (
          <div key={line} className={styles.step}>
            <b>✓</b>
            {line}
          </div>
        ))}
        <div className={`${styles.step} ${styles.wait}`}>
          <b>•</b>
          {t("support.pending")}
        </div>
      </div>
    );
  } else {
    const key = id === "factures" ? "invoices" : "event";
    const rows = t.raw(`${key}.rows`) as Row[];
    screen = (
      <div className={styles.mini}>
        <div className={styles.top}>
          <span>{t(`${key}.title`)}</span>
          {key === "invoices" && <span className="muted">{t("invoices.time")}</span>}
        </div>
        {rows.map(([a, b, status]) => (
          <div key={a} className={styles.row}>
            <span>{a}</span>
            <span>{b}</span>
            {/* Rows still waiting for a person get a neutral badge. */}
            <i className={status === rows[0][2] ? styles.ok : undefined}>{status}</i>
          </div>
        ))}
      </div>
    );
  }

  return <div className={`glass ${styles.visual} ${large ? styles.large : ""}`}>{screen}</div>;
}
