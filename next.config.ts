import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { guideIds, guides } from "./src/content/guides";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** French pages that used to live at the root before English became the default language. */
const formerFrenchRoots = ["/offres", "/realisations", "/a-propos", "/glossaire", "/mentions-legales", "/confidentialite"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Root paths that iOS and link-preview services guess without reading the page.
  async rewrites() {
    return [
      { source: "/apple-touch-icon.png", destination: "/apple-icon" },
      { source: "/apple-touch-icon-precomposed.png", destination: "/apple-icon" },
    ];
  },
  async redirects() {
    return [
      // The old Vercel address is a duplicate of the real domain. The Search Console file stays reachable there.
      {
        source: "/:path((?!googlee65da99a0ffc2737\\.html$).*)",
        has: [{ type: "host", value: "doopdrex.vercel.app" }],
        destination: "https://www.doopdrex.com/:path",
        permanent: true,
      },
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
