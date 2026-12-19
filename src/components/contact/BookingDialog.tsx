"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import styles from "./BookingDialog.module.css";

type Props = {
  url: string;
  labels: { button: string; title: string; newTab: string; close: string; loading: string };
};

/**
 * Booking button. A real link to the calendar, which opens over the page instead when JavaScript runs.
 * Nothing is requested from the booking provider before the click.
 */
export function BookingDialog({ url, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [src, setSrc] = useState<string>();
  const [loaded, setLoaded] = useState(false);

  function open(e: MouseEvent<HTMLAnchorElement>) {
    // Let "open in a new tab" shortcuts work as on any link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    // Keep the first address: reopening the panel must not lose a booking in progress.
    if (!src) {
      const next = new URL(url);
      next.searchParams.set("theme", document.documentElement.dataset.theme ?? "dark");
      setSrc(next.toString());
    }
    dialog.current?.showModal();
  }

  return (
    <>
      <a className="btn btn-lg" href={url} target="_blank" rel="noopener noreferrer" onClick={open}>
        {labels.button}
      </a>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className={styles.panel}>
          <div className={styles.bar}>
            <h2 id={titleId}>{labels.title}</h2>
            {/* Always offered: a blocked frame cannot be detected from here. */}
            <a className="link" href={url} target="_blank" rel="noopener noreferrer">
              {labels.newTab}
            </a>
            <button type="button" className={styles.close} aria-label={labels.close} onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className={styles.body}>
            {!loaded && (
              <p className={styles.loading} role="status">
                {labels.loading}
              </p>
            )}
            {src && <iframe src={src} title={labels.title} onLoad={() => setLoaded(true)} />}
          </div>
        </div>
      </dialog>
    </>
  );
}
