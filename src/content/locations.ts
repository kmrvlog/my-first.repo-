import type { FAQ, Location } from "@/lib/types";

/**
 * Service-area (location) pages.
 * Each page has UNIQUE copy — Google ignores or penalises copy-paste city pages.
 * ⚠️ Check response times, ZIP codes and landmarks before launch and adjust to reality.
 *
 * Once you publish Locations in WordPress, those replace this list.
 */

type LocInput = Omit<Location, "id" | "region" | "seo" | "faqs" | "neighborhoods" | "landmarks"> & {
  neighborhoods?: string[];
  landmarks?: string[];
  faqs?: FAQ[];
  description: string; // meta description, 120–156 characters
  seoTitle?: string; // ≤ 60 characters
};

let nextId = 101;
function loc(i: LocInput): Location {
  const { description, seoTitle, ...rest } = i;
  return {
    region: "CO",
    neighborhoods: [],
    landmarks: [],
    faqs: [],
    ...rest,
    id: nextId++,
    seo: { title: seoTitle ?? `Locksmith ${i.title} CO | 24/7 Lock and Key Solutions`, description },
  };
}

export const locations: Location[] = [
  // ─────────────────────────── Core area ───────────────────────────
  loc({
    slug: "thornton",
    title: "Thornton",
    excerpt: "Our home base on Washington St. Fast 24/7 locksmith help for homes, businesses and cars across every Thornton neighborhood.",
    content: `<p>Lock and Key Solutions is based at 9091 Washington St in Thornton, so this is where we reach customers fastest. Whether you are locked out near Thornton Parkway, need your locks rekeyed in a new build off 144th Avenue or lost your car keys at a shopping center along I-25, a local technician is close by.</p>
<p>Thornton has grown quickly, and many homes still use the basic locks the builder installed. Therefore, rekeying and deadbolt upgrades are some of our most popular jobs here. We also help Thornton businesses with master keys, keypads and storefront locks.</p>
<p>Because we live and work in the area, we know the neighborhoods, the traffic and the fastest routes. As a result, you get a realistic arrival time when you call.</p>
<h2>Thornton Locksmith Services</h2>
<p>Our Thornton team handles every kind of lock and key job. For homeowners, we open locked doors, rekey after a move, install smart locks and fit stronger deadbolts and strike plates. For renters and landlords, we rekey between tenants and replace lost mailbox keys.</p>
<p>Thornton businesses rely on us too. For example, we set up master key systems, install keypad entry, repair panic bars and fix aluminum storefront doors. Because our shop is right here on Washington St, we can often help the same day.</p>
<p>Drivers in Thornton call us for car lockouts, lost keys and key fob programming. Instead of towing your car to a dealership, we come to your driveway, your workplace or the parking lot.</p>
<h2>Why Thornton Chooses a Local Locksmith</h2>
<p>Many locksmith ads you see online are national call centers that send whoever is available. In contrast, we are a real Thornton business with a real address. You speak to our own team, you get a clear price before we start and the technician who arrives knows the area. That is the difference a truly local locksmith makes.</p>`,
    postcodes: ["80229", "80233", "80241", "80260", "80602"],
    neighborhoods: ["Original Thornton", "Eastlake", "Hunters Glen", "Thorncreek", "Riverdale"],
    landmarks: ["Carpenter Park", "the Thorncreek Golf Course area"],
    responseTime: "15–30 minutes",
    lat: 39.868,
    lng: -104.9719,
    faqs: [
      { question: "Is there a 24 hour locksmith in Thornton, CO?", answer: "Yes. Lock and Key Solutions is based on Washington St in Thornton and answers calls 24 hours a day, 7 days a week, including holidays." },
      { question: "Do you rekey new build homes in Thornton?", answer: "Yes. Builders and previous trades often have copies of your keys, so we recommend rekeying every new home. We can usually rekey a whole house in one visit." },
    ],
    seoTitle: "Locksmith Thornton CO | 24/7 Lock and Key Solutions",
    description: "Need a locksmith in Thornton, CO? Lock and Key Solutions is based locally and offers 24/7 lockouts, rekeying, car keys and commercial locks. Call now.",
  }),
  loc({
    slug: "denver",
    title: "Denver",
    excerpt: "Residential, commercial and automotive locksmith service across Denver, from north Denver to downtown.",
    content: `<p>We serve homeowners, renters, drivers and businesses throughout Denver. Our vans cover north Denver neighborhoods most quickly, and we also travel downtown and across the city for lockouts, lock changes and car keys.</p>
<p>Older Denver homes often have original mortise locks, worn deadbolts or doors that have shifted over the years. We repair and upgrade these locks while keeping the character of the home. For apartments and condos, we help both tenants and property managers.</p>
<p>Downtown businesses call us for storefront locks, access control and after-hours emergencies. Meanwhile, drivers call us when they lose keys or lock themselves out at work, at a game or out for dinner.</p>
<h2>Locksmith Services Across Denver</h2>
<p>Denver has every type of property, so our work here is varied. In historic neighborhoods such as Highland and Capitol Hill, we repair and rekey older locks and upgrade weak deadbolts. In newer condos and townhomes, we install smart locks and keypad deadbolts.</p>
<p>For Denver businesses, we design master key systems, install access control and repair panic bars and door closers. We can schedule larger jobs before opening or after closing, so your customers are not disturbed.</p>
<p>Above all, we give Denver customers honest answers. We tell you the price before we set off and an arrival time based on your exact location. If another locksmith can reach you faster, we will tell you that too.</p>`,
    postcodes: ["80202", "80205", "80211", "80216", "80221", "80229"],
    neighborhoods: ["Globeville", "Sunnyside", "Highland", "Five Points", "LoDo", "Capitol Hill"],
    landmarks: ["Union Station", "Coors Field"],
    responseTime: "20–40 minutes",
    lat: 39.7392,
    lng: -104.9903,
    faqs: [
      { question: "Do you cover all of Denver?", answer: "We cover most of Denver, and we reach north Denver fastest because we are based in nearby Thornton. Call us with your address for an honest arrival time." },
    ],
    seoTitle: "Locksmith Denver CO | 24/7 Lock and Key Solutions",
    description: "Trusted 24/7 locksmith in Denver, CO for home lockouts, lock changes, commercial locks and car keys. Fast mobile service from Lock and Key Solutions.",
  }),
  loc({
    slug: "northglenn",
    title: "Northglenn",
    excerpt: "Fast lockout help, deadbolt upgrades, rekeying and car key replacement for Northglenn homes and businesses.",
    content: `<p>Northglenn sits right next to our Thornton base, so we can usually reach you quickly. In fact, many of our Northglenn customers are only a few minutes' drive from our Washington St location.</p>
<p>Much of Northglenn was built several decades ago. As a result, many homes still have their original locks, which have seen years of daily use. Worn cylinders make keys hard to turn, and doors that have shifted over time often stop latching properly. We replace tired deadbolts, adjust strike plates and fit stronger hardware, so your front door works smoothly again.</p>
<p>We also help Northglenn renters and landlords. For example, we rekey apartments and rental homes between tenants and replace lost mailbox keys. In addition, local shops and offices call us for lock repairs, door closers and rekeying when staff change.</p>
<p>Finally, our mobile automotive service helps Northglenn drivers with car lockouts, spare keys and key fob programming. You do not need to tow your car to a dealership, because we come to you.</p>`,
    postcodes: ["80233", "80234", "80260"],
    landmarks: ["E.B. Rains Jr. Memorial Park"],
    responseTime: "15–30 minutes",
    lat: 39.8961,
    lng: -104.9811,
    faqs: [
      { question: "How quickly can a locksmith reach Northglenn?", answer: "Northglenn borders our Thornton base, so it is one of the areas we reach fastest. We give you an honest arrival time when you call." },
    ],
    description: "Locksmith in Northglenn, CO for lockouts, rekeying, deadbolts and car keys. Lock and Key Solutions is minutes away in Thornton and open 24/7.",
  }),
  loc({
    slug: "westminster",
    title: "Westminster",
    excerpt: "Mobile locksmith service for Westminster homes, businesses and vehicles, day or night.",
    content: `<p>From established neighborhoods near Federal Boulevard to newer homes in the north of the city, we provide full locksmith service across Westminster. Because Westminster borders Thornton, our technicians drive through the area every day.</p>
<p>Homeowners call us for rekeying after a move, smart lock installs and help with sliding patio doors that no longer lock securely. Meanwhile, families with busy schedules often choose keypad deadbolts, so nobody gets locked out after school.</p>
<p>Westminster also has a large business community. We help local offices, clinics and retail stores with master key systems, keypad entry, door closers and storefront lock repairs. Furthermore, we can schedule work before opening or after closing, so your customers are not disturbed.</p>
<p>Shoppers and commuters lock their keys in the car more often than you might think. If it happens to you, tell us where you are parked. We will come to you and open the car without damage.</p>`,
    postcodes: ["80030", "80031", "80234", "80021"],
    landmarks: ["The Orchard Town Center"],
    responseTime: "20–35 minutes",
    lat: 39.8367,
    lng: -105.0372,
    faqs: [
      { question: "Do you install smart locks in Westminster?", answer: "Yes. We install most popular smart locks and keypad deadbolts, and we adjust the door so the lock works smoothly and the battery lasts longer." },
    ],
    description: "24/7 locksmith in Westminster, CO for home lockouts, smart locks, business locks and car keys. Mobile service from Lock and Key Solutions.",
  }),
  loc({
    slug: "federal-heights",
    title: "Federal Heights",
    excerpt: "Quick locksmith help in Federal Heights for homes, apartments and vehicles.",
    content: `<p>Federal Heights is just minutes from our Thornton base, so we can usually reach you fast. This compact city has a lot of apartments, mobile home communities and rental homes. Consequently, we often work with both residents and property managers here.</p>
<p>For residents, we open locked doors, cut new keys and rekey locks after a lost key. For landlords and managers, we rekey units between tenants, replace mailbox locks and set up simple master key systems for maintenance staff.</p>
<p>We also help Federal Heights drivers. Whether you locked your keys in the car or lost your only key fob, our mobile van comes to you with the tools to cut and program a new key.</p>
<p>Above all, we keep our pricing clear. You get a quote on the phone before we set off, so you know exactly what to expect.</p>`,
    postcodes: ["80260", "80221"],
    responseTime: "15–30 minutes",
    lat: 39.8514,
    lng: -105.0156,
    faqs: [
      { question: "Can you rekey my apartment between tenants?", answer: "Yes. We rekey apartments and rental homes quickly, so new tenants get fresh keys and old keys stop working." },
    ],
    description: "Fast locksmith in Federal Heights, CO for apartment lockouts, rekeying, mailbox locks and car keys. Lock and Key Solutions is minutes away.",
  }),
  loc({
    slug: "commerce-city",
    title: "Commerce City",
    excerpt: "Commercial, residential and automotive locksmith help in Commerce City, including warehouses and fleets.",
    content: `<p>Commerce City is home to many warehouses, workshops and fleet yards. Therefore, commercial work makes up a large share of our jobs here. We install high-security locks, heavy-duty padlocks, gate locks and keypad entry for industrial buildings.</p>
<p>Many local businesses also run vans and trucks. We cut and program spare keys for work vehicles, often for several vehicles in one visit. As a result, your crew spends less time off the road.</p>
<p>Of course, Commerce City is also home to thousands of families. In neighborhoods such as Reunion, we help homeowners with lockouts, rekeying after a move and new deadbolts. Many of these homes are newer builds, so rekeying is a smart first step.</p>
<p>Whatever you need, our team is only a short drive from Thornton and ready to help 24 hours a day.</p>`,
    postcodes: ["80022", "80640"],
    neighborhoods: ["Reunion"],
    responseTime: "20–35 minutes",
    lat: 39.8083,
    lng: -104.9339,
    faqs: [
      { question: "Do you work on warehouse and gate locks?", answer: "Yes. We install and repair heavy-duty commercial locks, padlocks, gate locks and keypad entry systems for warehouses and yards." },
    ],
    description: "Commercial, home and car locksmith in Commerce City, CO. Warehouse locks, fleet keys, lockouts and rekeying, 24/7 from Lock and Key Solutions.",
  }),
  loc({
    slug: "brighton",
    title: "Brighton",
    excerpt: "Reliable locksmith service in Brighton for new-build rekeying, lockouts, lock changes and lost car keys.",
    content: `<p>Brighton is growing fast, with new neighborhoods, schools and businesses appearing every year. If you just moved into a new build, rekeying your locks is a smart first step. Builders, sales agents and trades may all have had keys during construction.</p>
<p>We also install smart locks and keypad deadbolts for busy families, and we reinforce doors with longer screws and stronger strike plates. These simple upgrades make a big difference to your home's security.</p>
<p>For Brighton's farms, workshops and small businesses, we install gate locks, padlocks and high-security cylinders. In addition, we help local shops with storefront locks and door closers.</p>
<p>For drivers, we offer mobile car key replacement and lockout help. Instead of towing your vehicle to a dealer, we come to your home, your work or the roadside.</p>`,
    postcodes: ["80601", "80602", "80603"],
    responseTime: "25–40 minutes",
    lat: 39.9853,
    lng: -104.8205,
    faqs: [
      { question: "Should I rekey a new build home in Brighton?", answer: "Yes. Many people may have had keys during construction and sales. Rekeying is quick and affordable, and it makes every old key useless." },
    ],
    description: "Locksmith in Brighton, CO for new-build rekeying, lockouts, smart locks and car keys. 24/7 mobile service from Lock and Key Solutions in Thornton.",
  }),
  loc({
    slug: "broomfield",
    title: "Broomfield",
    excerpt: "Home, office and car locksmith services across Broomfield, open 24/7.",
    content: `<p>Broomfield has a busy mix of family neighborhoods, offices and tech businesses. As a result, our work here is just as varied. One day we might rekey a home in Broomfield; the next, we might set up a master key system for an office.</p>
<p>For businesses, we install keypad and access control systems, so you can manage who enters your building without handing out keys. We also service panic bars, door closers and glass storefront doors.</p>
<p>For homeowners, we rekey locks after a move, install smart locks and upgrade deadbolts. We also secure sliding patio doors, which are a common weak spot.</p>
<p>If you are locked out of your car near the shopping and business areas off US-36, call us for fast, damage-free entry. We can also cut and program a replacement key on the spot.</p>`,
    postcodes: ["80020", "80023"],
    responseTime: "25–40 minutes",
    lat: 39.9205,
    lng: -105.0867,
    faqs: [
      { question: "Do you install access control for Broomfield offices?", answer: "Yes. We install keypad locks and access control systems, and we can work around your office hours to avoid disruption." },
    ],
    description: "24/7 locksmith in Broomfield, CO for office access control, home rekeying, smart locks and car lockouts. Call Lock and Key Solutions today.",
  }),

  // ─────────────────────────── New areas ───────────────────────────
  loc({
    slug: "arvada",
    title: "Arvada",
    excerpt: "Locksmith service for Arvada homes, Olde Town businesses and drivers — lockouts, rekeying, smart locks and car keys.",
    content: `<p>Arvada combines historic charm with growing new neighborhoods, and our locksmiths work across all of it. From older bungalows near Olde Town Arvada to newer homes in the north and west, we help residents keep their homes secure.</p>
<p>Older Arvada homes often have original hardware. For example, we regularly service vintage mortise locks and replace worn deadbolts while keeping the look of the door. In newer homes, rekeying after a move and installing smart locks are our most common jobs.</p>
<p>Olde Town Arvada is also full of restaurants, cafés and independent shops. We help these businesses with storefront locks, keypad entry, door closers and rekeying when staff change. Moreover, we can schedule the work before opening, so your customers never notice.</p>
<p>Locked your keys in the car at a park, a trailhead or the grocery store? Our mobile team comes to you, opens your car without damage and can make a new key if needed.</p>`,
    postcodes: ["80002", "80003", "80004", "80005", "80007"],
    neighborhoods: ["Olde Town Arvada"],
    landmarks: ["Olde Town Arvada", "the Arvada Center"],
    responseTime: "25–40 minutes",
    lat: 39.8028,
    lng: -105.0875,
    faqs: [
      { question: "Can you repair old mortise locks in Arvada homes?", answer: "Yes. We repair and rekey many older mortise locks, and we can replace them with matching hardware when they are beyond repair." },
    ],
    description: "Arvada locksmith for home lockouts, rekeying, vintage lock repair, Olde Town business locks and car keys. 24/7 from Lock and Key Solutions.",
  }),
  loc({
    slug: "aurora",
    title: "Aurora",
    excerpt: "Residential, commercial and automotive locksmith help in Aurora — call 24/7 for lockouts, lock changes and car keys.",
    content: `<p>Aurora is one of the largest cities in Colorado, and it covers a huge area. Therefore, we always give Aurora customers an honest arrival time based on their exact location. We reach northern Aurora, near I-70 and I-225, most quickly from our Thornton base.</p>
<p>Aurora has a wide mix of homes, from established neighborhoods to large new developments. We rekey locks for new homeowners, install keypad and smart locks, and reinforce doors against kick-ins. Apartment residents also call us for lockouts and lost keys.</p>
<p>The city also has a large medical, office and retail sector. For example, we help clinics, offices and stores with master key systems, access control, panic bars and high-security locks. Because many of these businesses run long hours, we can work early, late or at weekends.</p>
<p>Finally, our automotive service helps Aurora drivers with car lockouts, lost keys and key fob programming. We come to you, so you avoid the cost of a tow truck.</p>`,
    postcodes: ["80010", "80011", "80012", "80013", "80014", "80015", "80016", "80017", "80018", "80019", "80045"],
    landmarks: ["the Anschutz Medical Campus", "Stanley Marketplace"],
    responseTime: "30–45 minutes",
    lat: 39.7294,
    lng: -104.8319,
    faqs: [
      { question: "Do you cover all of Aurora?", answer: "We cover most of Aurora. Because the city is large, arrival times vary by location, so we give you an honest estimate when you call." },
    ],
    description: "Locksmith in Aurora, CO for home and apartment lockouts, lock changes, business security and car keys. 24/7 mobile service from Lock and Key Solutions.",
  }),
  loc({
    slug: "lakewood",
    title: "Lakewood",
    excerpt: "24/7 locksmith service in Lakewood for homes, condos, businesses and vehicles.",
    content: `<p>Lakewood stretches from the edge of Denver to the foothills, and our mobile locksmiths serve homes and businesses throughout the city. Whether you live in a condo near Belmar or a family home closer to the foothills, we bring the tools to you.</p>
<p>For homeowners, we handle lockouts, lock changes and rekeying. We also upgrade deadbolts and secure sliding doors and basement windows, which are common targets for burglars. Many Lakewood residents now choose keypad or smart locks, and we install and set them up for you.</p>
<p>For condo associations and property managers, we rekey units, replace mailbox locks and maintain common area doors. Similarly, local offices and stores rely on us for master keys, door closers and access control.</p>
<p>If you get locked out of your car after a hike or a shopping trip, call us. We open most vehicles in minutes without damage, and we can replace lost keys on the spot.</p>`,
    postcodes: ["80214", "80215", "80226", "80227", "80228", "80232", "80235"],
    landmarks: ["Belmar", "Bear Creek Lake Park"],
    responseTime: "30–45 minutes",
    lat: 39.7047,
    lng: -105.0814,
    faqs: [
      { question: "Do you work with condo associations in Lakewood?", answer: "Yes. We rekey units, replace mailbox locks and maintain shared doors and gates for condo associations and property managers." },
    ],
    description: "Lakewood, CO locksmith for lockouts, rekeying, smart locks, condo and business locks, and car keys. Open 24/7 — call Lock and Key Solutions.",
  }),
  loc({
    slug: "wheat-ridge",
    title: "Wheat Ridge",
    excerpt: "Friendly local locksmith help in Wheat Ridge — older home lock repairs, rekeying, lockouts and car keys.",
    content: `<p>Wheat Ridge is known for its established neighborhoods, larger lots and mature trees. Many of its homes were built decades ago. As a result, we often repair or replace older locks that have become stiff, loose or hard to use.</p>
<p>We also help homeowners improve security without changing the character of their home. For instance, we can add a stronger deadbolt, reinforce the door frame and secure detached garages and sheds. These upgrades are affordable and make a real difference.</p>
<p>Small businesses along the main corridors call us for rekeying, door closers, storefront lock repairs and keypad entry. Furthermore, we can create a simple master key system so owners carry one key instead of many.</p>
<p>For drivers, we provide lockout help, spare keys and key fob programming wherever your car is parked in Wheat Ridge.</p>`,
    postcodes: ["80033", "80212", "80214"],
    responseTime: "30–45 minutes",
    lat: 39.7661,
    lng: -105.0772,
    faqs: [
      { question: "Can you secure my detached garage or shed?", answer: "Yes. We install stronger locks, hasps and padlocks on garages, sheds and gates, and we can key them to match your house key." },
    ],
    description: "Wheat Ridge locksmith for older home lock repairs, rekeying, garage and shed locks, business locks and car keys. 24/7 Lock and Key Solutions.",
  }),
  loc({
    slug: "englewood",
    title: "Englewood",
    excerpt: "Locksmith help in Englewood for apartments, homes, medical offices and drivers.",
    content: `<p>Englewood sits just south of Denver, with a mix of older homes, apartments and busy commercial areas. Our mobile locksmiths travel down I-25 to help residents and businesses across the city.</p>
<p>Apartment and rental living is common in Englewood. Therefore, we often help tenants who are locked out and landlords who need units rekeyed between tenants. We also replace mailbox locks and repair building entry doors.</p>
<p>Englewood has a large medical and office community. We help clinics and offices with keypad entry, restricted keys, file cabinet locks and door closers. Because privacy and safety matter in these buildings, we focus on solid key control.</p>
<p>Homeowners call us for lock changes, rekeying and deadbolt upgrades, while drivers call us for car lockouts and replacement keys.</p>`,
    postcodes: ["80110", "80113", "80150"],
    landmarks: ["CityCenter Englewood"],
    responseTime: "35–50 minutes",
    lat: 39.6478,
    lng: -104.9878,
    faqs: [
      { question: "Do you help medical offices with security?", answer: "Yes. We install keypad locks, restricted key systems and cabinet locks, so only authorized staff can access sensitive areas." },
    ],
    description: "Englewood, CO locksmith for apartment lockouts, landlord rekeying, medical office security and car keys. 24/7 mobile help from Lock and Key Solutions.",
  }),
  loc({
    slug: "henderson",
    title: "Henderson",
    excerpt: "Locksmith service in Henderson, CO for homes, rural properties, workshops and vehicles.",
    content: `<p>Henderson sits just east of Thornton, along the South Platte River and the busy E-470 and I-76 corridors. It is a short drive from our base, so we can help quickly.</p>
<p>Henderson properties are often larger, with outbuildings, shops and gates. We secure these with heavy-duty padlocks, gate locks and high-security cylinders. We can also key several locks alike, so you carry one key for the house, the shop and the gate.</p>
<p>Many newer homes are going up in the area. If you just moved in, we recommend rekeying every exterior door. We also install smart locks and keypad deadbolts.</p>
<p>Because many drivers pass through on the highways, we often help with car lockouts and lost keys. Tell us your nearest exit or landmark, and our mobile van will find you.</p>`,
    postcodes: ["80640"],
    responseTime: "20–35 minutes",
    lat: 39.9222,
    lng: -104.8661,
    faqs: [
      { question: "Can you key my house, shop and gate to one key?", answer: "Yes, in most cases. We can rekey compatible locks so one key opens them all, or replace locks that cannot be keyed alike." },
    ],
    description: "Locksmith in Henderson, CO for gate and shop locks, new home rekeying, smart locks and roadside car lockouts. Minutes from Thornton, open 24/7.",
  }),
  loc({
    slug: "erie",
    title: "Erie",
    excerpt: "Locksmith service for Erie homes and businesses — rekeying, smart locks, lockouts and car keys.",
    content: `<p>Erie has grown from a small town into a busy community, with many new neighborhoods and young families. Our technicians travel up I-25 and across to Erie to help homeowners and local businesses.</p>
<p>Newer homes are common in Erie. Consequently, rekeying after a move is one of our most requested jobs. We also install keypad and smart locks, which are popular with families who want to stop carrying keys.</p>
<p>Shops and restaurants in historic downtown Erie on Briggs Street call us for storefront locks, door closers and rekeying. We are happy to work outside opening hours.</p>
<p>Locked out of your car? Lost your only key fob? Our mobile automotive service comes to you in Erie, so there is no need for a tow truck.</p>
<p>As always, you get a clear price on the phone before we drive out. Then our technician explains the work, completes it properly and tests every lock before leaving.</p>`,
    postcodes: ["80516"],
    landmarks: ["historic downtown Erie on Briggs Street"],
    responseTime: "30–45 minutes",
    lat: 40.0503,
    lng: -105.05,
    faqs: [
      { question: "Do you serve Erie, CO?", answer: "Yes. We regularly travel to Erie for home, business and car locksmith work. Call us for an arrival time." },
    ],
    description: "Erie, CO locksmith for new home rekeying, smart locks, downtown business locks and car key replacement. 24/7 service from Lock and Key Solutions.",
  }),
  loc({
    slug: "lafayette",
    title: "Lafayette",
    excerpt: "Locksmith help in Lafayette for homes, Old Town businesses and drivers.",
    content: `<p>Lafayette mixes historic homes in Old Town with newer neighborhoods on the edges of the city. Our locksmiths help residents and businesses across both.</p>
<p>In older Lafayette homes, we repair and replace worn locks, fix doors that will not latch and upgrade weak deadbolts. In newer homes, we rekey after a move and install smart locks for convenience and security.</p>
<p>The independent shops, cafés and restaurants along Public Road also rely on us. We repair storefront locks, install keypad entry for staff and adjust door closers so doors shut properly.</p>
<p>For drivers, we open locked cars and make replacement keys at your location in Lafayette.</p>
<p>Not sure whether to rekey or replace your locks? Our technician will look at your hardware and explain the options honestly. If your locks are in good condition, rekeying is usually the more affordable choice. If they are worn or low quality, we will recommend a stronger replacement instead.</p>`,
    postcodes: ["80026"],
    landmarks: ["Old Town Lafayette on Public Road"],
    responseTime: "30–45 minutes",
    lat: 39.9936,
    lng: -105.0897,
    faqs: [
      { question: "Can you install a keypad for my shop staff?", answer: "Yes. A keypad gives each employee their own code, so you can remove access instantly when someone leaves." },
    ],
    description: "Lafayette, CO locksmith for home lock repairs, rekeying, smart locks, shop keypads and car lockouts. Call Lock and Key Solutions any time, 24/7.",
  }),
  loc({
    slug: "louisville",
    title: "Louisville",
    excerpt: "Locksmith service for Louisville homes, Main Street businesses and offices.",
    content: `<p>Louisville is a close-knit community with a popular historic Main Street and plenty of family neighborhoods. Our technicians travel along US-36 to help homeowners, businesses and drivers here.</p>
<p>Many families are rebuilding or renovating homes in the area. When the work is finished, we rekey or replace every exterior lock, so contractors' keys no longer work. We also install smart locks and high-quality deadbolts.</p>
<p>Shops, restaurants and offices on and around Main Street call us for storefront locks, master key systems and access control. Similarly, office parks nearby rely on us for door closers and panic bar repairs.</p>
<p>We also offer mobile car lockout help and replacement keys anywhere in Louisville.</p>
<p>Before we set off, we give you a clear price and an honest arrival time. Once we arrive, we explain the work, finish it properly and test every lock before we leave. That simple approach is why so many local families and business owners keep our number saved.</p>`,
    postcodes: ["80027"],
    landmarks: ["historic Main Street"],
    responseTime: "35–50 minutes",
    lat: 39.9778,
    lng: -105.1319,
    faqs: [
      { question: "Should I rekey after a renovation or rebuild?", answer: "Yes. Contractors and trades often have keys during the work. Rekeying afterwards is quick and makes those keys useless." },
    ],
    description: "Louisville, CO locksmith for rekeying after renovations, smart locks, Main Street business locks and car keys. 24/7 from Lock and Key Solutions.",
  }),
  loc({
    slug: "superior",
    title: "Superior",
    excerpt: "Locksmith help in Superior, CO for homes, rebuilt properties and vehicles.",
    content: `<p>Superior is a small town between Boulder and Denver, with family neighborhoods and a growing town center. Our locksmiths travel along US-36 to help residents and local businesses.</p>
<p>Many homes in Superior are new or recently rebuilt. Therefore, we often rekey or replace locks once construction is finished, and we install smart locks and keypad deadbolts for busy households.</p>
<p>We also help local businesses with storefront locks, keypad entry and door closers, and we help drivers with lockouts and lost car keys.</p>
<p>Because Superior is a little farther from our Thornton base, we always give you an honest arrival time before we set off.</p>
<p>For new and rebuilt homes, we also recommend a quick security check. For example, we can make sure strike plates use long screws, sliding doors have a secondary lock and garage entry doors have a proper deadbolt. These small details make a big difference, and we can usually handle them in the same visit as your rekey.</p>`,
    postcodes: ["80027"],
    responseTime: "35–50 minutes",
    lat: 39.9528,
    lng: -105.1686,
    faqs: [],
    description: "Locksmith in Superior, CO for new and rebuilt home rekeying, smart locks, business locks and car lockouts. Call Lock and Key Solutions 24/7.",
  }),
];
