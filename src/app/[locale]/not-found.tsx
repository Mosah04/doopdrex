import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: { absolute: "404 · DoopDrex" },
  description: "Page introuvable · Page not found" };

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className={styles.page}>
      <span className={`serif ${styles.code}`} aria-hidden="true">404</span>
      <h1 className="serif">{t("title")}</h1>
      <p>{t("text")}</p>
      <Link href="/" className="btn btn-lg">
        {t("back")}
      </Link>
    </section>
  );
}
