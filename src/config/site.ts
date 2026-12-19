/**
 * Values that change between environments. Set them in `.env.local` (dev) or in
 * the hosting dashboard (production). See `.env.example`.
 */
export const site = {
  name: "DoopDrex",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.doopdrex.com",
  /** The person behind the studio, named on the About page, as guide author and in structured data. */
  founder: "Olouwa Shegoun Abdul Haad Moussa",
  /** Public address shown on the contact page. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@doopdrex.com",
  /** Scheduling page of the discovery call in each language, opened in a panel on the contact page. */
  bookingUrls: {
    en: "https://cal.com/doopdrex/discovery-call",
    fr: "https://cal.com/doopdrex/appel-decouverte",
  },
  /** Official profiles (LinkedIn, directories…), comma-separated, for structured data. */
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "").split(",").map((s) => s.trim()).filter(Boolean),
} as const;
