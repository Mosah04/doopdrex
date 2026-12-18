import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LogoMark } from "@/lib/logo-mark";

export const alt = "DoopDrex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** One flex item per word: the image renderer draws uneven spaces inside a single text run. */
const words = (text: string, color?: string) => text.trim().split(/\s+/).map((w) => <span key={w} style={{ color }}>{w}</span>);

/** Default social card, shared by every page of a language. */
export default async function Image({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return new ImageResponse(
    (
      // Centered, so the square crops used by messaging apps still show the mark and the headline.
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 44, padding: 72, color: "#f2eef7", textAlign: "center",
          background: "radial-gradient(circle at 50% 45%, #3a1a8a 0%, #07050a 65%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 56 }}>
          <LogoMark size={120} />
          DoopDrex
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 56, lineHeight: 1.15 }}>
          <div style={{ display: "flex", gap: 15 }}>{words(t("hero.titleStart"))}</div>
          <div style={{ display: "flex", gap: 15 }}>
            {words(t("hero.titleEmphasis"), "#9b5cf0")}
            {words(t("hero.titleEnd"))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
