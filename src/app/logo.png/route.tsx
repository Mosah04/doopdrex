import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/logo-mark";

export const dynamic = "force-static";

/** 512 px raster logo for structured data (some engines ignore SVG logos). */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#07050a" }}>
        <LogoMark size={340} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
