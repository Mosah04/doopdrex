"use client";

import { useEffect, useRef } from "react";
import styles from "./Manifesto.module.css";

/** Each fragment lights up as it scrolls into the upper part of the screen. */
export function Manifesto({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const spans = ref.current?.querySelectorAll("span");
    if (!spans?.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle(styles.lit, e.isIntersecting || e.boundingClientRect.top < 0)),
      { rootMargin: "0px 0px -28% 0px" },
    );
    spans.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section">
      <p ref={ref} className={`serif ${styles.manifesto}`}>
        {lines.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </p>
    </section>
  );
}
