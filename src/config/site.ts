/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS — EDIT THIS FILE FIRST
 * ─────────────────────────────────────────────────────────────
 * Your NAP (Name, Address, Phone) must match your Google Business
 * Profile EXACTLY (same spelling, same phone format, same suite no.).
 * Consistent NAP across the web is one of the strongest local SEO signals.
 *
 * Services and locations are normally managed in WordPress. The
 * `fallbackServices` / `fallbackLocations` below are only used when
 * WordPress is unreachable or has no content yet, so the site never breaks.
 */

export const siteConfig = {
  name: "KeyPoint Locksmiths",
  legalName: "KeyPoint Locksmiths LLC",
  tagline: "24/7 Emergency Locksmith — Fast, Licensed & Insured",
  description:
    "Trusted local locksmith offering 24/7 emergency lockouts, lock changes, rekeying, car key replacement and security upgrades. Fast response, upfront pricing.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_US",
  language: "en",

  phone: "(555) 123-4567", // displayed
  phoneE164: "+15551234567", // used in tel: links and schema
  email: "help@keypointlocksmiths.com",

  address: {
    street: "123 Main Street, Suite 4",
    city: "Springfield",
    region: "IL", // state / county
    postalCode: "62701",
    country: "US", // ISO 3166-1 alpha-2
  },
  geo: { lat: 39.7817, lng: -89.6501 },

  // Google Maps embed URL for your Business Profile (Share → Embed a map → copy src)
  mapEmbedUrl:
    "https://www.google.com/maps?q=123+Main+Street+Springfield+IL+62701&output=embed",
  // Link to your Google Business Profile (used in schema `hasMap` + "Find us" link)
  googleBusinessUrl: "https://maps.google.com/?q=KeyPoint+Locksmiths+Springfield",

  // Opening hours. For a 24/7 business keep `is24x7: true`.
  is24x7: true,
  openingHours: [
    // Used only when is24x7 is false. Days: Monday..Sunday, 24h times.
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { days: ["Saturday"], opens: "09:00", closes: "14:00" },
  ],

  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
  foundingYear: 2012,
  licenseNumber: "IL-LS-000000", // shown in footer – builds trust (remove if not applicable)

  // Aggregate rating – only include REAL numbers that match your Google reviews.
  // Set to null to omit (fake ratings can earn a Google manual penalty).
  rating: { value: 4.9, count: 312 } as { value: number; count: number } | null,

  social: {
    facebook: "https://www.facebook.com/your-page",
    instagram: "",
    yelp: "https://www.yelp.com/biz/your-business",
    x: "",
  },

  logo: "/logo.svg",
  ogImage: "/og-image.png",

  averageResponseMinutes: 20,
};

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Areas We Serve" },
  { href: "/blog", label: "Tips & News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
