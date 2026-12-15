import styles from "./Ambient.module.css";

/** Slow, blurred violet glows behind the whole page. They give the glass something to refract. */
export function Ambient() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
