import { normalizeUrl } from "@/lib/url";

/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS — EDIT THIS FILE FIRST
 * ─────────────────────────────────────────────────────────────
 * Your NAP (Name, Address, Phone) must match your Google Business
 * Profile EXACTLY (same spelling, same phone format).
 * Consistent NAP across the web is one of the strongest local SEO signals.
 */

export const siteConfig = {
  name: "Lock and Key Solutions",
  legalName: "Lock and Key Solutions",
  tagline: "Denver Locksmith Expert — Open 24/7",
  description:
    "Lock and Key Solutions is a 24/7 Denver locksmith based in Thornton, CO. Lockouts, lock changes, rekeying, commercial locks and car keys across the Denver metro.",
  // Accepts "lockandkeysolution24.com" or "https://lockandkeysolution24.com".
  // Falls back to the live domain in production so canonicals/sitemap are never "localhost".
  url:
    normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
    (process.env.NODE_ENV === "production" ? "https://lockandkeysolution24.com" : "http://localhost:3000"),
  locale: "en_US",
  language: "en",

  // Default <title> for the home page and the brand used in every page title
  homeTitle: "Denver Locksmith Expert | Lock and Key Solutions",

  phone: "(303) 586-1503", // shown on the site
  phoneE164: "+13035861503", // used in tel: links and schema
  email: "mdrakibahmed515@gmail.com",

  /** Booking + contact form leads are emailed here (keep it lowercase). */
  leadEmail: "mdrakibahmed515@gmail.com",

  address: {
    // Leave `street` empty if you are a mobile / service-area business with no
    // storefront (Google requires service-area businesses to hide the address).
    street: "9091 Washington St",
    city: "Thornton",
    region: "CO",
    postalCode: "80229",
    country: "US",
  },
  geo: { lat: 39.8576, lng: -104.9779 }, // 9091 Washington St, Thornton (approx. – fine-tune from Google Maps if needed)

  /** The main city you target in titles and headings. */
  primaryMarket: "Denver",

  mapEmbedUrl: "https://www.google.com/maps?q=9091+Washington+St,+Thornton,+CO+80229&z=13&output=embed",
  // Paste your Google Business Profile link here once it is live (used in schema + footer).
  googleBusinessUrl: "",

  is24x7: true,
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  ],

  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
  foundingYear: null as number | null, // e.g. 2015 – shows "X+ years" in the trust bar
  licenseNumber: "", // Colorado has no statewide locksmith license; leave empty unless you have one

  // Only add REAL numbers that match your Google reviews. null = hidden.
  rating: null as { value: number; count: number } | null,

  social: {
    facebook: "",
    instagram: "",
    yelp: "",
    x: "",
  },

  /**
   * Search engine verification codes (only the code, not the whole <meta> tag).
   * Google Search Console → Add property → URL prefix → "HTML tag" method.
   * You can also set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Hostinger instead.
   */
  googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION || "",
  bingSiteVerification: process.env.BING_SITE_VERIFICATION || "",

  logo: "/logo.svg",
  ogImage: "/og-image.png",

  averageResponseMinutes: 30, // shown as "about 30 minutes" – set to what you can reliably achieve
};

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Areas We Serve" },
  { href: "/booking", label: "Book Online" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
