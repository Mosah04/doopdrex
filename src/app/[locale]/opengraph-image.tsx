import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LogoMark } from "@/lib/logo-mark";

export const alt = "DoopDrex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
        <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 44 }}>
          <LogoMark size={96} />
          DoopDrex
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>{t("hero.titleStart").trim()}</span>
          <span style={{ display: "flex" }}>
            <span style={{ color: "#9b5cf0", marginRight: 20 }}>{t("hero.titleEmphasis")}</span>
            {t("hero.titleEnd").trim()}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
