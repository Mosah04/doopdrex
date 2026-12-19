import styles from "./CallVisual.module.css";

type Props = {
  labels: { title: string; tag: string; steps: string[]; link: string; noteTitle: string; note: string };
};

/** Decorative example of the kind of task we look at on the call. Not real data, and no fake time slots. */
export function CallVisual({ labels }: Props) {
  return (
    <div className={styles.visual} aria-hidden="true" data-nosnippet="">
      <div className={`glass ${styles.frame}`}>
        <div className={styles.mini}>
          <div className={styles.top}>
            <span>{labels.title}</span>
            <span>{labels.tag}</span>
          </div>
          <ul className={styles.chain}>
            {labels.steps.map((step, i) => (
              <li key={step}>
                {step}
                {i > 0 && <span className={styles.hand}>{labels.link}</span>}
              </li>
            ))}
          </ul>
          <div className={styles.note}>
            <small>{labels.noteTitle}</small>
            <span>{labels.note}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
