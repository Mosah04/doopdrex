"use client";

import { useId, useState } from "react";
import styles from "./Estimator.module.css";

type Props = {
  title: string;
  peopleLabel: string;
  hoursLabel: string;
  resultLabel: string;
  note: string;
  locale: string;
};

/** Working weeks in a year, holidays excluded: keeps the estimate conservative. */
const WORKING_WEEKS = 46;

/** Lets the visitor size the problem with their own numbers. No default figure is assumed. */
export function Estimator({ title, peopleLabel, hoursLabel, resultLabel, note, locale }: Props) {
  // A realistic example, so the result speaks before the visitor types anything.
  const [people, setPeople] = useState("3");
  const [hours, setHours] = useState("5");
  const id = useId();
  const total = Math.round((Number(people) || 0) * (Number(hours) || 0) * WORKING_WEEKS);

  return (
    <div className={`glass ${styles.box}`}>
      <p className={styles.title}>{title}</p>
      <div className={styles.fields}>
        <label htmlFor={`${id}-p`}>
          {peopleLabel}
          <input id={`${id}-p`} inputMode="numeric" type="number" min={0} max={500} placeholder="0" value={people} onChange={(e) => setPeople(e.target.value)} />
        </label>
        <label htmlFor={`${id}-h`}>
          {hoursLabel}
          <input id={`${id}-h`} inputMode="decimal" type="number" min={0} max={60} step={0.5} placeholder="0" value={hours} onChange={(e) => setHours(e.target.value)} />
        </label>
      </div>
      <output className={styles.result} htmlFor={`${id}-p ${id}-h`} aria-live="polite">
        <span className="serif">{total.toLocaleString(locale)}</span>
        {resultLabel}
      </output>
      <p className={styles.note}>{note}</p>
    </div>
  );
}
