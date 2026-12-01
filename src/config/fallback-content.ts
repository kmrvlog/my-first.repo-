import type { Location, Service, Testimonial } from "@/lib/types";

/**
 * Demo / fallback content. Used ONLY when WordPress is not configured or
 * returns nothing, so the site renders during setup. Replace with real
 * content in WordPress (Services + Locations post types) before launch.
 */

const noSeo = {};

export const fallbackServices: Service[] = [
  {
    id: 1,
    slug: "emergency-locksmith",
    title: "24/7 Emergency Locksmith",
    icon: "🚨",
    emergency: true,
    priceFrom: "$79",
    excerpt:
      "Locked out of your home, car or business? Our mobile locksmiths arrive in around 20 minutes, day or night.",
    content: `<p>Being locked out is stressful — especially late at night. Our emergency locksmiths are on call <strong>24 hours a day, 365 days a year</strong>, including holidays.</p>
<h2>What we can help with</h2>
<ul><li>House and apartment lockouts</li><li>Snapped or stuck keys</li><li>Broken locks after a break-in</li><li>Lost keys and lock changes</li><li>Boarding up and making premises secure</li></ul>
<p>We use non-destructive entry techniques wherever possible, so in most cases there's no damage to your door or lock.</p>`,
    faqs: [
      { question: "How fast can an emergency locksmith get to me?", answer: "Our average response time is around 20 minutes within our core service area. We'll give you an accurate ETA when you call." },
      { question: "Do you charge extra at night?", answer: "We quote a clear, fixed price on the phone before we set off, so there are no surprises — whatever the time." },
    ],
    seo: noSeo,
  },
  {
    id: 2,
    slug: "residential-locksmith",
    title: "Residential Locksmith",
    icon: "🏠",
    priceFrom: "$69",
    excerpt: "Lock changes, rekeying, smart locks and high-security upgrades for homes and apartments.",
    content: `<p>Keep your family safe with a home security upgrade from a licensed local locksmith.</p>
<ul><li>Lock replacement and repair</li><li>Rekeying after moving house</li><li>Deadbolt and anti-snap lock installation</li><li>Smart lock and keypad installation</li><li>Window and patio door locks</li></ul>`,
    faqs: [
      { question: "Should I change my locks after moving into a new home?", answer: "Yes. You never know who still has a key. Rekeying is an affordable way to make sure only you have access." },
    ],
    seo: noSeo,
  },
  {
    id: 3,
    slug: "car-locksmith",
    title: "Auto Locksmith & Car Keys",
    icon: "🚗",
    emergency: true,
    priceFrom: "$89",
    excerpt: "Car lockouts, lost car keys, transponder key programming and key fob replacement — on the spot.",
    content: `<p>Our fully equipped vans let us cut and program car keys at the roadside, often for less than a dealership.</p>
<ul><li>Vehicle lockouts</li><li>Lost and replacement car keys</li><li>Transponder chip and fob programming</li><li>Broken key extraction</li><li>Ignition repair</li></ul>`,
    faqs: [
      { question: "Can you make a car key without the original?", answer: "Yes. We can cut and program a new key for most makes and models using your vehicle's VIN and proof of ownership." },
    ],
    seo: noSeo,
  },
  {
    id: 4,
    slug: "commercial-locksmith",
    title: "Commercial Locksmith",
    icon: "🏢",
    priceFrom: "$99",
    excerpt: "Master key systems, access control, panic bars and high-security locks for businesses.",
    content: `<p>Protect your premises, stock and staff with commercial-grade security.</p>
<ul><li>Master key systems</li><li>Access control and keypads</li><li>Panic bars and exit devices</li><li>Door closers</li><li>Safe installation</li></ul>`,
    faqs: [
      { question: "Can you set up a master key system for my office?", answer: "Yes — we design master key systems so managers have one key for everything while staff only access the areas they need." },
    ],
    seo: noSeo,
  },
  {
    id: 5,
    slug: "lock-rekeying",
    title: "Lock Rekeying",
    icon: "🔑",
    priceFrom: "$25 / lock",
    excerpt: "Make old keys useless without replacing your hardware — the fast, low-cost way to restore security.",
    content: `<p>Rekeying changes the internal pins of your existing lock so old keys no longer work. It's quicker and cheaper than replacing the lock.</p>`,
    faqs: [
      { question: "What's the difference between rekeying and replacing a lock?", answer: "Rekeying changes the pins so a new key works; replacing swaps the whole lock. Rekeying is cheaper if your existing locks are in good condition." },
    ],
    seo: noSeo,
  },
  {
    id: 6,
    slug: "safe-opening",
    title: "Safe Opening & Repair",
    icon: "🔒",
    priceFrom: "$120",
    excerpt: "Forgotten combination or faulty keypad? We open, repair and install home and business safes.",
    content: `<p>We open most safes without damaging the contents, and can repair, recombinate or replace locks.</p>`,
    faqs: [],
    seo: noSeo,
  },
];

export const fallbackLocations: Location[] = [
  {
    id: 101,
    slug: "springfield",
    title: "Springfield",
    region: "IL",
    excerpt: "Our home base — 24/7 locksmith coverage across every Springfield neighborhood.",
    content: `<p>KeyPoint Locksmiths is based on Main Street, so Springfield is where we're fastest. Whether you're locked out downtown or need a lock change near Washington Park, a local technician is usually only minutes away.</p>`,
    postcodes: ["62701", "62702", "62703", "62704"],
    neighborhoods: ["Downtown", "Enos Park", "Washington Park", "Leland Grove"],
    landmarks: ["the Old State Capitol", "Washington Park"],
    responseTime: "15–20 minutes",
    lat: 39.7817,
    lng: -89.6501,
    faqs: [
      { question: "Do you have a locksmith near me in Springfield?", answer: "Yes — our workshop is in downtown Springfield and we have vans covering the whole city around the clock." },
    ],
    seo: noSeo,
  },
  {
    id: 102,
    slug: "chatham",
    title: "Chatham",
    region: "IL",
    excerpt: "Emergency lockouts, lock changes and car keys in Chatham, IL.",
    content: `<p>We cover all of Chatham, from the historic village center to the newer subdivisions off Route 4. Most Chatham callouts are reached in under half an hour.</p>`,
    postcodes: ["62629"],
    neighborhoods: ["Village Center", "Chatham Park"],
    landmarks: ["Chatham Community Park"],
    responseTime: "20–30 minutes",
    lat: 39.6761,
    lng: -89.7045,
    faqs: [],
    seo: noSeo,
  },
  {
    id: 103,
    slug: "rochester",
    title: "Rochester",
    region: "IL",
    excerpt: "Trusted residential and auto locksmith serving Rochester, IL.",
    content: `<p>Rochester homeowners rely on us for rekeying after a move, smart-lock installs and fast lockout help.</p>`,
    postcodes: ["62563"],
    neighborhoods: [],
    landmarks: [],
    responseTime: "20–30 minutes",
    lat: 39.7495,
    lng: -89.5318,
    faqs: [],
    seo: noSeo,
  },
  {
    id: 104,
    slug: "sherman",
    title: "Sherman",
    region: "IL",
    excerpt: "Mobile locksmith in Sherman, IL — homes, vehicles and businesses.",
    content: `<p>From lockouts to lost car keys, our mobile vans cover Sherman and the surrounding countryside.</p>`,
    postcodes: ["62684"],
    neighborhoods: [],
    landmarks: [],
    responseTime: "20–30 minutes",
    lat: 39.8939,
    lng: -89.6048,
    faqs: [],
    seo: noSeo,
  },
];

export const fallbackTestimonials: Testimonial[] = [
  { name: "Sarah M.", location: "Springfield", rating: 5, text: "Locked out at 11pm with my kids. They were here in 15 minutes and got us in without any damage. Lifesavers!" },
  { name: "James R.", location: "Chatham", rating: 5, text: "Lost my only car key. They cut and programmed a new one in my driveway for half what the dealer quoted." },
  { name: "Priya K.", location: "Rochester", rating: 5, text: "Rekeyed every lock in our new house the same day. Friendly, professional and great value." },
];

export const generalFaqs = [
  { question: "Are you licensed and insured?", answer: "Yes. All our technicians are fully licensed, background-checked and insured for your peace of mind." },
  { question: "How much does a locksmith cost?", answer: "Prices depend on the job, time and lock type. We always give you a clear quote over the phone before we start — no hidden fees." },
  { question: "Do you work 24 hours a day?", answer: "Yes. Our emergency locksmiths are available 24/7, including weekends and public holidays." },
  { question: "What payment methods do you accept?", answer: "We accept cash and all major credit and debit cards." },
];
