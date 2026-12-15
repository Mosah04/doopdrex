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
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, color: "#f2eef7", fontSize: 30,
          background: "radial-gradient(circle at 75% 40%, #3a1a8a 0%, #07050a 60%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <LogoMark size={52} />
          DoopDrex
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, letterSpacing: -2 }}>
          <span>{t("hero.titleStart").trim()}</span>
          <span style={{ display: "flex" }}>
            <span style={{ color: "#9b5cf0", marginRight: 22 }}>{t("hero.titleEmphasis")}</span>
            {t("hero.titleEnd").trim()}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
