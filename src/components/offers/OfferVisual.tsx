import { useTranslations } from "next-intl";
import type { CSSProperties, ReactNode } from "react";
import type { OfferId } from "@/content/offers";
import styles from "./OfferVisual.module.css";

type Props = { id: OfferId; variant?: "hero" | "thumb" };

/** Stagger index for the entrance animation. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;
const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/**
 * Stylised screen of what each offer delivers, in the same glass family as WorkVisual.
 * Decorative: the hero's heading and lead carry the meaning. CSS only, no JavaScript.
 */
export function OfferVisual({ id, variant = "hero" }: Props) {
  const t = useTranslations("offers.visuals");
  const scenes: Record<OfferId, () => ReactNode> = {
    "agents-ia": () => <AgentScene t={t} />,
    "logiciels-sur-mesure": () => <SoftwareScene t={t} />,
    automatisation: () => <AutomationScene t={t} />,
    "sites-web": () => <WebsiteScene t={t} />,
    suivi: () => <CareScene t={t} />,
  };
  return (
    <div className={cx("glass", styles.frame, variant === "thumb" && styles.thumb)} data-scene={id} aria-hidden="true" data-nosnippet="">
      {scenes[id]()}
    </div>
  );
}

type T = ReturnType<typeof useTranslations<"offers.visuals">>;
type Row = { quote: string; tag: string; status: string };

function AgentScene({ t }: { t: T }) {
  const rows = t.raw("agents-ia.rows") as Row[];
  return (
    <div className={styles.mini}>
      <div className={styles.top}>
        <span>{t("agents-ia.title")}</span>
        <span className={styles.muted}>{t("agents-ia.meta")}</span>
      </div>
      <ul className={styles.list}>
        {rows.map((r, i) => {
          const last = i === rows.length - 1;
          return (
            <li key={r.quote} className={cx(styles.row, styles.in, last && styles.focus, i === 1 && styles.hideSm)} style={at(i)}>
              <span className={styles.quote}>{r.quote}</span>
              <i className={cx(styles.tag, styles.in)} style={at(i + 1)}>{r.tag}</i>
              <i className={cx(styles.status, last ? styles.pending : styles.ok)}>{r.status}</i>
            </li>
          );
        })}
      </ul>
      <div className={cx(styles.draft, styles.in)} style={at(rows.length + 1)}>
        <small className={styles.muted}>{t("agents-ia.draftLabel")}</small>
        <p>{t("agents-ia.draft")}</p>
        <div className={styles.actions}>
          <span className={styles.btnPrimary}>{t("agents-ia.approve")}</span>
          <span className={styles.btnGhost}>{t("agents-ia.edit")}</span>
        </div>
      </div>
      <small className={styles.foot}>{t("agents-ia.note")}</small>
    </div>
  );
}

const BARS = [40, 65, 55, 80, 70];

function SoftwareScene({ t }: { t: T }) {
  const sources = t.raw("logiciels-sur-mesure.sources") as string[];
  const kpis = t.raw("logiciels-sur-mesure.kpis") as { value: string; label: string }[];
  const days = t.raw("logiciels-sur-mesure.days") as string[];
  return (
    <div className={styles.split}>
      <ul className={styles.sources}>
        {sources.map((s, i) => (
          <li key={s} className={cx(styles.source, styles.in)} style={at(i)}>
            <i className={styles.srcIcon} />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <svg className={styles.links} viewBox="0 0 60 120" preserveAspectRatio="none">
        <path pathLength={1} d="M0 20 C 30 20, 30 60, 60 60" />
        <path pathLength={1} d="M0 60 L 60 60" />
        <path pathLength={1} d="M0 100 C 30 100, 30 60, 60 60" />
      </svg>
      <span className={styles.down}>↓</span>
      <div className={styles.mini}>
        <div className={styles.top}>
          <span>{t("logiciels-sur-mesure.title")}</span>
          <span className={styles.muted}>{t("logiciels-sur-mesure.meta")}</span>
        </div>
        <div className={styles.kpis}>
          {kpis.map((k, i) => (
            <div key={k.label} className={cx(styles.kpi, styles.in)} style={at(i + 3)}>
              <b>{k.value}</b>
              <small>{k.label}</small>
            </div>
          ))}
        </div>
        <div className={styles.chart}>
          <small className={styles.muted}>{t("logiciels-sur-mesure.chartLabel")}</small>
          <div className={styles.bars}>
            {BARS.map((h, i) => (
              <div key={i} className={styles.barCol}>
                <i className={styles.bar} style={{ ...at(i), height: `${h}%` }} />
                <span>{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <small className={styles.foot}>{t("logiciels-sur-mesure.foot")}</small>
      </div>
    </div>
  );
}

function AutomationScene({ t }: { t: T }) {
  const fields = t.raw("automatisation.fields") as [string, string][];
  return (
    <div className={styles.split}>
      <div className={styles.doc}>
        <small>{t("automatisation.file")}</small>
        {[0, 1, 2, 3, 4, 5, 6].map((n) => {
          const hl = [1, 2, 4, 5].indexOf(n);
          return <i key={n} className={cx(styles.skel, hl >= 0 && styles.hl)} style={hl >= 0 ? at(hl) : undefined} />;
        })}
      </div>
      <div className={styles.pipe}>
        <i className={styles.dot} />
      </div>
      <span className={styles.down}>↓</span>
      <div className={styles.mini}>
        <div className={styles.top}>
          <span>{t("automatisation.title")}</span>
        </div>
        <dl className={styles.fields}>
          {fields.map(([label, value], i) => (
            <div key={label} className={cx(styles.field, styles.in)} style={at(i + 1)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.foot}>
          <i className={cx(styles.status, styles.ok)}>✓ {t("automatisation.status")}</i>
          <small>{t("automatisation.foot")}</small>
        </div>
      </div>
    </div>
  );
}

function WebsiteScene({ t }: { t: T }) {
  const langs = t.raw("sites-web.langs") as [string, string];
  const headlines = t.raw("sites-web.headlines") as [string, string];
  const ctas = t.raw("sites-web.ctas") as [string, string];
  return (
    <div className={styles.web}>
      <div className={styles.mini}>
        <div className={styles.top}>
          <span className={styles.url}>{t("sites-web.url")}</span>
          <span className={styles.langs}>
            <i className={styles.knob} />
            <b>{langs[0]}</b>
            <b>{langs[1]}</b>
          </span>
        </div>
        <div className={styles.page}>
          <p className={cx("serif", styles.headline, styles.swap)}>
            <span className={styles.l1}>{headlines[0]}</span>
            <span className={styles.l2}>{headlines[1]}</span>
          </p>
          <i className={styles.skel} />
          <i className={cx(styles.skel, styles.short)} />
          <span className={cx(styles.fakeBtn, styles.swap)}>
            <span className={styles.l1}>{ctas[0]}</span>
            <span className={styles.l2}>{ctas[1]}</span>
          </span>
        </div>
      </div>
      <div className={styles.toast}>
        <b>{t("sites-web.toastTitle")}</b>
        <small>{t("sites-web.toastMeta")}</small>
      </div>
      <i className={cx(styles.status, styles.ok, styles.badge)}>{t("sites-web.badge")}</i>
    </div>
  );
}

function CareScene({ t }: { t: T }) {
  const log = t.raw("suivi.log") as [string, string][];
  return (
    <div className={styles.mini}>
      <div className={styles.top}>
        <span>{t("suivi.title")}</span>
      </div>
      <div className={styles.state}>
        <i className={styles.pulse} />
        <span>{t("suivi.status")}</span>
      </div>
      <div className={styles.uptime}>
        <div className={styles.ticks}>
          {Array.from({ length: 30 }, (_, i) => (
            <i key={i} className={cx(i === 18 && styles.maint, i < 10 && styles.hideSm)} style={at(i)} />
          ))}
        </div>
        <small className={styles.muted}>{t("suivi.uptimeLabel")}</small>
      </div>
      <ol className={styles.log}>
        {log.map(([date, action], i) => (
          <li key={action} className={cx(styles.in, i === 3 && styles.hideSm)} style={at(i)}>
            <time>{date}</time>
            <span>{action}</span>
            <b>✓</b>
          </li>
        ))}
      </ol>
      <small className={styles.foot}>{t("suivi.foot")}</small>
    </div>
  );
}
