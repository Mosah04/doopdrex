import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "404 · DoopDrex" },
  description: "Page introuvable · Page not found" };

/** Fallback for paths outside any language (e.g. "/wp-login.php"). */
export default function RootNotFound() {
  return (
    <html lang="fr">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", background: "#07050a", color: "#f2eef7", fontFamily: "system-ui, sans-serif" }}>
        <div>
          <p style={{ fontSize: 72, margin: 0, color: "#9b5cf0", fontStyle: "italic" }}>404</p>
          <p>
            <Link href="/" style={{ color: "inherit" }}>DoopDrex (FR)</Link> · <Link href="/en" style={{ color: "inherit" }}>DoopDrex (EN)</Link>
          </p>
        </div>
      </body>
    </html>
  );
}
