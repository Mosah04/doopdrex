import type { ReactNode } from "react";

/** Pass-through: `[locale]/layout.tsx` renders <html>. Needed so unknown root paths get a real 404. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
