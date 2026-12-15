import { useTranslations } from "next-intl";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Method.module.css";

type Step = { title: string; text: string };

export function Method() {
  const t = useTranslations("home");
  const steps = t.raw("method.steps") as Step[];

  return (
    <section className="section" id="methode">
      <SectionHead title={t("method.title")} lead={t("method.lead")} />
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={step.title} className={`glass ${styles.step}`}>
            <span className={`serif ${styles.num}`}>{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
