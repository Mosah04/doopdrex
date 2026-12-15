import styles from "./LegalPage.module.css";

type Section = { title: string; text: string };

/** Plain, readable layout shared by the legal notice and the privacy policy. */
export function LegalPage({ title, sections, updated }: { title: string; sections: Section[]; updated: string }) {
  return (
    <section className={`section page-top ${styles.page}`}>
      <h1 className="serif">{title}</h1>
      <p className={styles.updated}>{updated}</p>
      {sections.map((s) => (
        <div key={s.title} className={styles.part}>
          <h2>{s.title}</h2>
          {s.text.split("\n").map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      ))}
    </section>
  );
}
