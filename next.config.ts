import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { guideIds, guides } from "./src/content/guides";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** French pages that used to live at the root before English became the default language. */
const formerFrenchRoots = ["/offres", "/realisations", "/a-propos", "/glossaire", "/mentions-legales", "/confidentialite"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // English lives at the root: "/en/..." is a permanent duplicate.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      // Former French URLs move under "/fr".
      ...formerFrenchRoots.map((root) => ({ source: `${root}/:path*`, destination: `/fr${root}/:path*`, permanent: true })),
      // "/guides" exists in both languages; only the French slugs moved.
      ...guideIds.map((id) => ({ source: `/guides/${guides[id].slugs.fr}`, destination: `/fr/guides/${guides[id].slugs.fr}`, permanent: true })),
    ];
  },
};

export default withNextIntl(nextConfig);
