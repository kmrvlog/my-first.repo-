import type { FAQ, Location, Service, Testimonial } from "@/lib/types";
import { residential } from "@/content/services/residential";
import { commercial } from "@/content/services/commercial";
import { automotive } from "@/content/services/automotive";

/**
 * Built-in content. WordPress content (Services / Locations post types)
 * replaces it automatically once published there.
 */

export const fallbackServices: Service[] = [residential, commercial, automotive];

export const fallbackLocations: Location[] = [
  {
    id: 101,
    slug: "thornton",
    title: "Thornton",
    region: "CO",
    excerpt: "Our home base. Fast 24/7 locksmith help for homes, businesses and cars across every Thornton neighborhood.",
    content: `<p>Lock and Key Solutions is based in Thornton, so this is where we reach customers fastest. Whether you are locked out near Thornton Parkway, need your locks rekeyed in a new build off 144th Avenue or lost your car keys at a shopping center along I-25, a local technician is close by.</p>
<p>Thornton has grown quickly, and many homes still use the basic locks the builder installed. Therefore, rekeying and deadbolt upgrades are some of our most popular jobs here. We also help Thornton businesses with master keys, keypads and storefront locks.</p>
<p>Because we live and work in the area, we know the neighborhoods, the traffic and the fastest routes. As a result, you get a realistic arrival time when you call.</p>`,
    postcodes: ["80229", "80233", "80241", "80260", "80602"],
    neighborhoods: ["Original Thornton", "Eastlake", "Hunters Glen", "Thorncreek", "Riverdale"],
    landmarks: ["Carpenter Park", "the Thorncreek Golf Course area"],
    responseTime: "15–30 minutes",
    lat: 39.868,
    lng: -104.9719,
    faqs: [
      { question: "Is there a 24 hour locksmith in Thornton, CO?", answer: "Yes. Lock and Key Solutions is based in Thornton and answers calls 24 hours a day, 7 days a week, including holidays." },
      { question: "Do you rekey new build homes in Thornton?", answer: "Yes. Builders and previous trades often have copies of your keys, so we recommend rekeying every new home. We can usually rekey a whole house in one visit." },
    ],
    seo: {
      title: "Locksmith Thornton CO | 24/7 Lock and Key Solutions",
      description: "Need a locksmith in Thornton, CO? Lock and Key Solutions is based locally and offers 24/7 lockouts, rekeying, car keys and commercial locks. Call now.",
    },
  },
  {
    id: 102,
    slug: "denver",
    title: "Denver",
    region: "CO",
    excerpt: "Residential, commercial and automotive locksmith service across Denver, from north Denver to downtown.",
    content: `<p>We serve homeowners, renters, drivers and businesses throughout Denver. Our vans cover north Denver neighborhoods most quickly, and we also travel downtown and across the city for lockouts, lock changes and car keys.</p>
<p>Older Denver homes often have original mortise locks, worn deadbolts or doors that have shifted over the years. We repair and upgrade these locks while keeping the character of the home. For apartments and condos, we help both tenants and property managers.</p>
<p>Downtown businesses call us for storefront locks, access control and after-hours emergencies. Meanwhile, drivers call us when they lose keys or lock themselves out at work, at a game or out for dinner.</p>`,
    postcodes: ["80202", "80205", "80211", "80216", "80221", "80229"],
    neighborhoods: ["Globeville", "Sunnyside", "Highland", "Five Points", "LoDo", "Capitol Hill"],
    landmarks: ["Union Station", "Coors Field"],
    responseTime: "20–40 minutes",
    lat: 39.7392,
    lng: -104.9903,
    faqs: [
      { question: "Do you cover all of Denver?", answer: "We cover most of Denver, and we reach north Denver fastest because we are based in nearby Thornton. Call us with your address for an honest arrival time." },
    ],
    seo: {
      title: "Locksmith Denver CO | 24/7 Lock and Key Solutions",
      description: "Trusted 24/7 locksmith in Denver, CO for home lockouts, lock changes, commercial locks and car keys. Fast mobile service from Lock and Key Solutions.",
    },
  },
  {
    id: 103,
    slug: "northglenn",
    title: "Northglenn",
    region: "CO",
    excerpt: "Fast lockout help, rekeying and car key replacement for Northglenn residents and businesses.",
    content: `<p>Northglenn sits right next to our Thornton base, so we usually reach you quickly. Many Northglenn homes were built decades ago, and their locks have seen a lot of use. As a result, we often replace worn deadbolts and fix doors that no longer latch properly.</p>
<p>We also help Northglenn drivers with car lockouts and spare keys, and we support local shops with lock repairs and rekeying when staff change.</p>`,
    postcodes: ["80233", "80234", "80260"],
    neighborhoods: [],
    landmarks: ["E.B. Rains Jr. Memorial Park"],
    responseTime: "15–30 minutes",
    lat: 39.8961,
    lng: -104.9811,
    faqs: [],
    seo: {},
  },
  {
    id: 104,
    slug: "westminster",
    title: "Westminster",
    region: "CO",
    excerpt: "Mobile locksmith service for Westminster homes, businesses and vehicles, day or night.",
    content: `<p>From older neighborhoods near Federal Boulevard to newer homes in the north, we provide full locksmith service across Westminster. Homeowners call us for rekeying, smart lock installs and lockouts. Meanwhile, local businesses rely on us for keypads, door closers and storefront repairs.</p>
<p>We also help shoppers and commuters who lock their keys in the car. Just tell us where you are parked and we will come to you.</p>`,
    postcodes: ["80030", "80031", "80234", "80021"],
    neighborhoods: [],
    landmarks: ["The Orchard Town Center"],
    responseTime: "20–35 minutes",
    lat: 39.8367,
    lng: -105.0372,
    faqs: [],
    seo: {},
  },
  {
    id: 105,
    slug: "commerce-city",
    title: "Commerce City",
    region: "CO",
    excerpt: "Commercial, residential and automotive locksmith help in Commerce City, including warehouses and fleets.",
    content: `<p>Commerce City is home to many warehouses, workshops and fleet yards, so commercial work makes up a large share of our jobs here. We install high-security locks, padlocks, gate locks and access control, and we cut spare keys for work vans and trucks.</p>
<p>Of course, we also help families in neighborhoods such as Reunion with lockouts, rekeying and new deadbolts.</p>`,
    postcodes: ["80022", "80640"],
    neighborhoods: ["Reunion"],
    landmarks: [],
    responseTime: "20–35 minutes",
    lat: 39.8083,
    lng: -104.9339,
    faqs: [],
    seo: {},
  },
  {
    id: 106,
    slug: "brighton",
    title: "Brighton",
    region: "CO",
    excerpt: "Reliable locksmith service in Brighton for lockouts, lock changes and lost car keys.",
    content: `<p>Brighton is growing fast, with many new homes and businesses. If you just moved into a new build, rekeying your locks is a smart first step. We also install smart locks and keypad deadbolts for busy families.</p>
<p>For drivers, we offer mobile car key replacement, so you do not need to tow your vehicle to a dealer.</p>`,
    postcodes: ["80601", "80602", "80603"],
    neighborhoods: [],
    landmarks: [],
    responseTime: "25–40 minutes",
    lat: 39.9853,
    lng: -104.8205,
    faqs: [],
    seo: {},
  },
  {
    id: 107,
    slug: "broomfield",
    title: "Broomfield",
    region: "CO",
    excerpt: "Home, office and car locksmith services across Broomfield.",
    content: `<p>Broomfield has a busy mix of homes, offices and tech businesses. We help offices with master key systems and access control, and we help homeowners with rekeying and lock upgrades.</p>
<p>If you are locked out of your car near the shopping and business areas off US-36, call us for fast, damage-free entry.</p>`,
    postcodes: ["80020", "80023"],
    neighborhoods: [],
    landmarks: [],
    responseTime: "25–40 minutes",
    lat: 39.9205,
    lng: -105.0867,
    faqs: [],
    seo: {},
  },
  {
    id: 108,
    slug: "federal-heights",
    title: "Federal Heights",
    region: "CO",
    excerpt: "Quick locksmith help in Federal Heights for homes, apartments and vehicles.",
    content: `<p>Federal Heights is just minutes from our Thornton base. We help apartment residents and property managers with lockouts, rekeying between tenants and mailbox locks. We also assist drivers with lockouts and spare car keys.</p>`,
    postcodes: ["80260"],
    neighborhoods: [],
    landmarks: [],
    responseTime: "15–30 minutes",
    lat: 39.8514,
    lng: -105.0156,
    faqs: [],
    seo: {},
  },
];

/** Add REAL customer reviews here (copy them from Google with permission). Empty = section hidden. */
export const fallbackTestimonials: Testimonial[] = [];

export const homeFaqs: FAQ[] = [
  {
    question: "How fast can a Denver locksmith get to me?",
    answer: `It depends on where you are and the time of day. Because we are based in Thornton, we reach north Denver suburbs fastest. When you call, we give you an honest arrival time before we set off.`,
  },
  {
    question: "Are you really open 24 hours a day?",
    answer: "Yes. We answer calls 24 hours a day, 7 days a week, including weekends and holidays. Lockouts never keep office hours, so neither do we.",
  },
  {
    question: "How much does a locksmith cost in Denver?",
    answer: "Prices depend on the job, the type of lock and the time of day. We always give you a clear quote on the phone before we drive out, so there are no surprises.",
  },
  {
    question: "Can you open my door without damaging it?",
    answer: "In most cases, yes. We use non-destructive entry methods first. If we ever need to drill a lock, we explain why and ask for your approval first.",
  },
  {
    question: "Can you make a car key if I lost all my keys?",
    answer: "Yes, for most vehicles. We use your VIN and proof of ownership to cut and program a new key on the spot, often for less than a dealership.",
  },
  {
    question: "What areas do you serve?",
    answer: "We serve Thornton, Denver, Northglenn, Westminster, Federal Heights, Commerce City, Brighton, Broomfield and nearby communities across the Denver metro.",
  },
];
