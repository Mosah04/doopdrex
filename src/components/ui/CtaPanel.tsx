import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import styles from "./CtaPanel.module.css";

type Props = {
  title: ReactNode;
  text: string;
  button: string;
  size?: "large" | "medium";
  /** Pre-selects the offer or demo in the contact form. */
  query?: Record<string, string>;
  /** Short reassurance line under the button. */
  microcopy?: string;
};

/** The last step of every page: one sentence, one button, always towards the discovery call. */
export function CtaPanel({ title, text, button, size = "large", query, microcopy }: Props) {
  return (
    <section className={`glass ${styles.panel} ${size === "medium" ? styles.medium : ""}`}>
      <h2 className="serif">{title}</h2>
      <p>{text}</p>
      <Link href={{ pathname: "/contact", query }} className="btn btn-lg">
        {button}
      </Link>
      {microcopy && <small className={styles.micro}>{microcopy}</small>}
    </section>
  );
}
