"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./Header.module.css";

type Props = {
  brand: ReactNode;
  nav: ReactNode;
  tools: ReactNode;
  openLabel: string;
  closeLabel: string;
};

/** Client part of the header: frosted background on scroll, and the mobile menu. */
export function HeaderShell({ brand, nav, tools, openLabel, closeLabel }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const classes = [styles.header, scrolled && styles.scrolled, open && styles.open].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      {brand}
      {/* Following a link closes the mobile menu. */}
      <nav id="site-nav" className={styles.nav} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {nav}
      </nav>
      <div className={styles.tools}>
        {tools}
        <button
          type="button"
          className={`${styles.iconButton} ${styles.menuButton}`}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? closeLabel : openLabel}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
