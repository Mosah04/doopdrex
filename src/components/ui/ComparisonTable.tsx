import { SectionHead } from "./SectionHead";
import styles from "./ComparisonTable.module.css";

export type Comparison = { title: string; columns: string[]; rows: { criterion: string; values: string[] }[] };

/** Criteria in rows, options in columns; the first column is ours and is highlighted. */
export function ComparisonTable({ title, columns, rows }: Comparison) {
  return (
    <section className="section">
      <SectionHead title={title} />
      <div className={`glass ${styles.wrap}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <td />
              {columns.map((col, i) => (
                <th key={col} scope="col" className={i === 0 ? styles.us : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.criterion}>
                <th scope="row">{row.criterion}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={i === 0 ? styles.us : undefined}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
