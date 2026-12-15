import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

type Props = { title: ReactNode; lead?: ReactNode; as?: "h1" | "h2" };

/** Big serif title on the left, a short selling line on the right. */
export function SectionHead({ title, lead, as: Heading = "h2" }: Props) {
  return (
    <div className={styles.head}>
      <Heading className={`serif ${Heading === "h1" ? styles.h1 : ""}`}>{title}</Heading>
      {lead && <p>{lead}</p>}
    </div>
  );
}
