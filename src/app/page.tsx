/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { fallbackTestimonials, homeFaqs } from "@/config/fallback-content";
import { getLocations, getServices } from "@/lib/wordpress";
import { getPublishedPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { PhoneLink, PhoneIcon } from "@/components/PhoneLink";
import { TrustBar } from "@/components/TrustBar";
import { Testimonials } from "@/components/Testimonials";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";

/**
 * HOME PAGE
 * Focus keyphrase: "Denver locksmith"
 * SEO title:        "Denver Locksmith Expert | Lock and Key Solutions" (48 chars)
 * Meta description: 150 chars, includes the keyphrase + Thornton
 * H1:               "Denver Lock and Key Solutions"
 */
// Re-check hourly so newly scheduled blog posts appear on the home page.
export const revalidate = 3600;

export const metadata = buildMetadata({
  title: siteConfig.homeTitle,
  description:
    "Lock and Key Solutions is your 24/7 Denver locksmith expert, based in Thornton, CO. Lockouts, rekeying, commercial locks and car keys. Call or book now.",
  path: "/",
  seo: { title: siteConfig.homeTitle },
});

const CARD_SLUGS = ["residential-locksmith-denver", "commercial-locksmith-denver", "automotive-locksmith-denver"];

const cardCopy: Record<string, { heading: string; text: string }> = {
  "residential-locksmith-denver": {
    heading: "Residential Locksmith",
    text: "Home lockouts, lock changes, rekeying after a move, smart lock installs and stronger deadbolts. We help Denver and Thornton homeowners, renters and landlords keep every door secure.",
  },
  "commercial-locksmith-denver": {
    heading: "Commercial Locksmith",
    text: "Master key systems, keypad and access control, panic bars, door closers and storefront locks. We keep Denver offices, shops, restaurants and warehouses secure with minimal downtime.",
  },
  "automotive-locksmith-denver": {
    heading: "Automotive Locksmith",
    text: "Car lockouts, lost car keys, transponder keys and key fob programming at your location. Our mobile vans help Denver drivers get back on the road, often for less than the dealer.",
  },
};

export default async function HomePage() {
  const [services, locations, allPosts] = await Promise.all([getServices(), getLocations(), getPublishedPosts()]);
  const posts = allPosts.slice(0, 3);
  const cards = CARD_SLUGS.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const cardList = cards.length ? cards : services.slice(0, 3);

  return (
    <>
      {/* ───────────── HERO + CTA #1 ───────────── */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium">📍 Based in Thornton, CO · Serving all of Denver</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Denver Lock and Key Solutions</h1>
            <p className="mt-5 max-w-xl text-lg text-brand-100">
              Lock and Key Solutions is the Denver locksmith expert that homeowners, businesses and drivers call first. From our base in Thornton, we
              offer fast lockout help, lock changes, rekeying, commercial security and car keys across the Denver metro area, 24 hours a day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PhoneLink className="btn-primary text-lg" label={`Call ${siteConfig.phone}`} />
              <Link href="/booking" className="btn-outline-light text-lg">Book Online</Link>
            </div>
            <p className="mt-4 text-sm text-brand-100">Open 24/7 · Clear prices before we start · We come to you</p>
          </div>
          <img
            src="/images/denver-locksmith.svg"
            alt="Denver locksmith from Lock and Key Solutions ready for an emergency lockout"
            width={1200}
            height={630}
            className="h-auto w-full rounded-2xl shadow-2xl"
            fetchPriority="high"
          />
        </div>
        <div className="container-page pb-12"><TrustBar /></div>
      </section>

      {/* ───────────── 3 SERVICE CARDS ───────────── */}
      <section className="container-page py-16" aria-labelledby="services-heading">
        <h2 id="services-heading" className="section-title">Denver Locksmith Services for Homes, Businesses and Cars</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          Every lock problem is different. That is why our team offers three specialist services. Choose the one that fits your situation, or simply
          call us and we will point you in the right direction. Each service page explains the work in detail, so you know exactly what to expect
          before our Denver locksmith arrives. Whether you own a home, run a business or drive to work every day, we have the tools and the experience to help.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {cardList.map((s) => {
            const copy = cardCopy[s.slug] ?? { heading: s.title, text: s.excerpt };
            return (
              <li key={s.slug} className="card flex flex-col p-0">
                {s.image && <img src={s.image.url} alt={s.image.alt} width={600} height={315} loading="lazy" className="aspect-[1200/630] w-full rounded-t-xl object-cover" />}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-slate-900">{copy.heading}</h3>
                  <p className="mt-3 flex-1 text-slate-600">{copy.text}</p>
                  <Link href={`/services/${s.slug}`} className="btn-primary mt-6 justify-center" aria-label={`Read more about our ${copy.heading.toLowerCase()} service`}>
                    Read More →
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ───────────── EMERGENCY ───────────── */}
      <section className="bg-white py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose prose-slate max-w-none prose-headings:text-slate-900">
            <h2>Emergency Locksmith Denver: Help When You Need It Most</h2>
            <p>
              Lockouts never happen at a good time. For example, you might lock yourself out while taking the trash out on a freezing January night.
              Maybe your key snaps in the lock just as you leave for work. Or perhaps you come home from a trip and find signs of a break-in. In every one
              of these moments, you need a Denver locksmith who answers the phone and shows up fast.
            </p>
            <p>
              That is exactly what we do. Our emergency team works around the clock across Denver, Thornton and nearby suburbs. When you call, a real person
              answers. We ask a few quick questions, then give you a clear price and an honest arrival time. Next, a mobile technician drives straight to you
              in a fully stocked van.
            </p>
            <p>Our emergency locksmith service covers:</p>
            <ul>
              <li>House, apartment and condo lockouts</li>
              <li>Office, shop and warehouse lockouts</li>
              <li>Car, truck and SUV lockouts</li>
              <li>Broken keys stuck in a lock or ignition</li>
              <li>Lost keys and urgent lock changes</li>
              <li>Securing doors after a burglary or forced entry</li>
            </ul>
            <p>
              In most cases, we open the door without any damage. First, we use non-destructive tools. We only consider drilling as a last resort, and we
              always ask first. Once you are back inside, we can rekey or replace the lock on the spot. As a result, a lost key never leaves your property at
              risk.
            </p>
          </div>
          {/* CTA #2 – emergency call box */}
          <aside className="self-center rounded-2xl bg-accent-500 p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-wide">Emergency? Do not wait.</p>
            <p className="mt-2 text-3xl font-extrabold leading-tight">Locked out right now?</p>
            <p className="mt-3 text-amber-50">Call our emergency line. A Denver locksmith is ready to drive to you 24 hours a day, including weekends and holidays.</p>
            <a href={`tel:${siteConfig.phoneE164}`} className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-xl font-extrabold text-accent-600 shadow hover:bg-amber-50">
              <PhoneIcon className="h-6 w-6" /> {siteConfig.phone}
            </a>
            <p className="mt-3 text-center text-sm text-amber-50">Tap to call · Clear price on the phone</p>
          </aside>
        </div>
      </section>

      {/* ───────────── HOMEOWNERS ───────────── */}
      <section className="container-page py-16">
        <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-brand-700">
          <h2>Locksmith for Denver Homeowners</h2>
          <p>
            Your home should feel safe. Yet many Denver homes still use the cheap locks the builder installed years ago. In addition, most homeowners have
            no idea how many old keys are still out there. Previous owners, contractors, cleaners and neighbors may all have copies.
          </p>
          <p>
            Our residential team fixes these weak spots quickly and affordably. For instance, we can rekey every lock in a typical house in about an hour.
            We also install strong deadbolts, reinforce weak door frames and set up smart locks, so you can lock and unlock your door from your phone.
          </p>
          <h3>Popular services for homeowners</h3>
          <ul>
            <li><strong>Rekeying after a move:</strong> make every old key useless without replacing your hardware.</li>
            <li><strong>Lock changes:</strong> upgrade worn or low-grade locks to stronger, longer-lasting models.</li>
            <li><strong>Smart locks and keypads:</strong> no more hidden spare keys under the mat.</li>
            <li><strong>Door reinforcement:</strong> long screws and heavy strike plates that resist kick-ins.</li>
            <li><strong>Patio door and window locks:</strong> secure the entry points burglars love most.</li>
          </ul>
          <p>
            Above all, we give honest advice. We will never push you into work your home does not need. Instead, we explain your options in plain
            language and let you decide. Read our full guide to{" "}
            <Link href="/services/residential-locksmith-denver">residential locksmith services in Denver</Link> to learn more.
          </p>
        </div>
      </section>

      {/* ───────────── BUSINESSES ───────────── */}
      <section className="bg-white py-16">
        <div className="container-page prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-brand-700">
          <h2>Commercial Locksmith Solutions for Denver Businesses</h2>
          <p>
            A business faces very different risks than a home. More people come and go. Staff change often. Meanwhile, doors open and close hundreds of
            times a day, so locks and closers wear out much faster. That is why local business owners trust a dedicated Denver locksmith to keep their
            buildings secure.
          </p>
          <p>
            We help offices, retail stores, restaurants, warehouses, clinics and property managers. For example, we design master key systems, so each
            person carries one key that opens only the doors they need. We also install keypad locks and access control, so you can delete a code
            instead of chasing a lost key.
          </p>
          <p>
            In addition, we install and repair panic bars, exit devices, door closers and aluminum storefront locks. Because downtime costs money, we
            schedule larger jobs early in the morning, after closing or on weekends. See our{" "}
            <Link href="/services/commercial-locksmith-denver">commercial locksmith services</Link> for the full list.
          </p>
        </div>
      </section>

      {/* ───────────── AUTOMOTIVE ───────────── */}
      <section className="container-page py-16">
        <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-brand-700">
          <h2>Car Lockouts and Car Key Replacement in Denver</h2>
          <p>
            Locked your keys in the car at the grocery store? Lost your only key fob? Most drivers call the dealership first. However, the dealer usually
            needs the car on site. That often means a tow truck, a long wait and a bigger bill.
          </p>
          <p>
            Our mobile automotive service works differently. Instead of towing your car, we come to you. Our vans carry key cutting machines and
            programming tools. Therefore, we can open your car, cut a new key and program a transponder chip or key fob right where you are parked.
          </p>
          <p>
            We work on most cars, trucks, vans and SUVs, including Ford, Chevrolet, Toyota, Honda, Nissan, Jeep, Subaru, Hyundai and Kia. Even if you have
            lost every key, we can usually make a new one using your VIN and proof of ownership. Learn more about our{" "}
            <Link href="/services/automotive-locksmith-denver">automotive locksmith service in Denver</Link>.
          </p>
        </div>
      </section>

      {/* ───────────── ALWAYS OPEN ───────────── */}
      <section className="bg-brand-900 py-16 text-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Always Open: Your 24/7 Denver Locksmith</h2>
            <p className="mt-4 text-brand-100">
              Lock problems do not wait for business hours, and neither do we. Our Denver locksmith team is always open. That means 24 hours a day, 7 days
              a week, 365 days a year. We answer calls on weekends, at midnight and on public holidays, including Thanksgiving, Christmas and New Year&apos;s Day.
            </p>
            <p className="mt-4 text-brand-100">
              Being always open matters most in winter. Colorado temperatures can drop fast after dark. As a result, a late-night lockout is more than an
              inconvenience. It can be a real safety risk. When you call us at night, we treat it as a priority and tell you exactly when to expect us.
            </p>
            <p className="mt-4 text-brand-100">
              Of course, not every job is an emergency. For planned work like rekeying, smart lock installs or a master key system, you can book a time that
              suits you, including evenings and weekends.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-8 text-center">
            <p className="text-6xl font-extrabold text-accent-500">24/7</p>
            <p className="mt-2 text-lg font-semibold">Open every day of the year</p>
            <dl className="mt-6 space-y-2 text-left text-brand-100">
              <div className="flex justify-between border-b border-white/10 pb-2"><dt>Monday – Friday</dt><dd className="font-semibold text-white">Open 24 hours</dd></div>
              <div className="flex justify-between border-b border-white/10 pb-2"><dt>Saturday – Sunday</dt><dd className="font-semibold text-white">Open 24 hours</dd></div>
              <div className="flex justify-between"><dt>Public holidays</dt><dd className="font-semibold text-white">Open 24 hours</dd></div>
            </dl>
            <PhoneLink className="btn-primary mt-6 w-full justify-center" label="Call Day or Night" />
          </div>
        </div>
      </section>

      {/* ───────────── NEAR ME ───────────── */}
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-brand-700">
            <h2>Locksmith Near Me in Thornton and Denver</h2>
            <p>
              When you search for a &quot;locksmith near me&quot;, you want someone who is actually nearby. Many websites look local but send your call to a
              national dispatch center. In contrast, Lock and Key Solutions is a real local business. We are based in{" "}
              <a href="https://www.thorntonco.gov" target="_blank" rel="noopener">Thornton, Colorado</a>, and our technicians live and work in the Denver metro area.
            </p>
            <p>
              Because we are local, we know the neighborhoods, the traffic and the fastest routes. Therefore, we can give you a realistic arrival time. We
              reach Thornton, Northglenn and Federal Heights fastest. We also serve the rest of Denver and the surrounding suburbs every day.
            </p>
            <p>Choose your area below to see local response times and services:</p>
          </div>
          <div>
            <ul className="flex flex-wrap gap-3">
              {locations.filter((l) => !l.parent).map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}`} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:border-brand-600 hover:text-brand-700">
                    Locksmith {l.title}{l.region ? `, ${l.region}` : ""}
                  </Link>
                </li>
              ))}
            </ul>
            {locations.some((l) => l.parent === "denver") && (
              <p className="mt-4 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Denver neighborhoods: </span>
                {locations.filter((l) => l.parent === "denver").map((l, i, arr) => (
                  <span key={l.slug}>
                    <Link href={`/locations/${l.slug}`} className="text-brand-700 hover:underline">{l.title}</Link>
                    {i < arr.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            )}
            <iframe
              title="Map of the Lock and Key Solutions service area around Thornton and Denver"
              src={siteConfig.mapEmbedUrl}
              className="mt-6 h-72 w-full rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ───────────── THORNTON ───────────── */}
      <section className="bg-slate-100 py-16">
        <div className="container-page prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-brand-700">
          <h2>Your Trusted Locksmith in Thornton, Colorado</h2>
          <p>
            Thornton is our home, and we are proud to serve our neighbors. The city has grown quickly over the last twenty years. As a result, thousands of
            families now live in newer homes with basic builder locks. Many of those locks have never been rekeyed, even after several owners.
          </p>
          <p>
            Because we are based right here, Thornton customers often get our fastest response times. We regularly help residents in Original Thornton,
            Eastlake, Hunters Glen, Thorncreek and the newer neighborhoods north of 136th Avenue. We also support local shops, offices and restaurants along
            the I-25 corridor.
          </p>
          <p>
            In addition, we help Thornton drivers who lock their keys in the car at work, at the gym or while running errands. Whatever you need, a
            Thornton locksmith from our team can usually be on the way within minutes. Visit our{" "}
            <Link href="/locations/thornton">Thornton locksmith page</Link> for local details and ZIP codes.
          </p>
        </div>
      </section>

      {/* ───────────── WHY CHOOSE US ───────────── */}
      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="section-title">Why Choose Our Denver Locksmith Team?</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            There are plenty of locksmiths in Denver. So why do so many local families and businesses call us? It comes down to a few simple promises that
            we keep on every job.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Honest, upfront pricing", d: "We give you a clear price on the phone before we drive out. You will never face hidden fees or a surprise bill at the end." },
              { t: "Fast mobile service", d: "Our fully stocked vans come to your home, business or vehicle. Most jobs are finished in a single visit." },
              { t: "Damage-free entry", d: "We use professional tools and non-destructive methods first, so your doors, locks and car stay in great shape." },
              { t: "Local and accountable", d: "We are a Thornton business, not a call center. Your neighbors are our customers, so our reputation matters." },
            ].map((f) => (
              <li key={f.t} className="card">
                <h3 className="font-bold text-slate-900">{f.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-slate-600">
            Just as important, we respect your property. Our technicians arrive in marked vans, explain the work before they start and clean up after
            themselves. Finally, they test every lock and key before they leave, so you know the job is done right.
          </p>
        </div>
      </section>

      {/* ───────────── HOW IT WORKS ───────────── */}
      <section className="container-page py-16">
        <h2 className="section-title">How Our Locksmith Service Works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { n: "1", t: "Call or book online", d: "Tell us what happened and where you are. We will give you a clear price and an honest arrival time." },
            { n: "2", t: "We come to you", d: "A Denver locksmith drives straight to your location in a fully stocked van, ready to solve the problem." },
            { n: "3", t: "Problem solved", d: "We open, repair, rekey or replace the lock, then test everything. You only pay the price we agreed." },
          ].map((s) => (
            <li key={s.n} className="card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 font-bold text-white">{s.n}</span>
              <h3 className="mt-4 font-bold text-slate-900">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────────── TIPS ───────────── */}
      <section className="container-page pb-16">
        <div className="prose prose-slate max-w-none prose-headings:text-slate-900">
          <h2>Simple Ways to Avoid a Lockout</h2>
          <p>
            Even the best Denver locksmith would rather help you plan ahead than rescue you at midnight. Fortunately, a few easy habits can save you time,
            money and stress.
          </p>
          <ul>
            <li><strong>Make a spare key now.</strong> Give it to a trusted neighbor or family member instead of hiding it outside.</li>
            <li><strong>Consider a keypad or smart lock.</strong> With a code, you cannot lock yourself out of the house.</li>
            <li><strong>Get a spare car key.</strong> A spare costs far less than replacing a lost key in an emergency.</li>
            <li><strong>Replace worn keys early.</strong> Bent or worn keys are far more likely to snap inside the lock.</li>
            <li><strong>Change key fob batteries.</strong> Cold Colorado winters drain them faster than you might expect.</li>
          </ul>
          <p>
            Finally, save our number in your phone today. That way, if something does go wrong, help is only one tap away.
          </p>
        </div>
      </section>

      {/* ───────────── CTA #3 – BOOKING ───────────── */}
      <section className="container-page pb-16">
        <div className="grid gap-6 rounded-2xl border-2 border-brand-700 bg-brand-50 p-8 md:grid-cols-[1.5fr_1fr] md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Planning a Lock Upgrade? Book Online in 60 Seconds</h2>
            <p className="mt-3 text-slate-700">
              Moving into a new home? Hiring new staff? Need a spare car key before a road trip? Pick a date and time that suits you, and we will confirm
              your appointment quickly.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/booking" className="btn-primary justify-center text-lg">Book Your Appointment</Link>
            <Link href="/contact" className="text-center text-sm font-semibold text-brand-700 hover:underline">Or send us a question →</Link>
          </div>
        </div>
      </section>

      {fallbackTestimonials.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-page">
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="mt-8"><Testimonials items={fallbackTestimonials} /></div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="section-title">Latest Security Tips from Our Locksmiths</h2>
              <Link href="/blog" className="font-semibold text-brand-700 hover:underline">View all articles →</Link>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="card block h-full">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{p.categories[0]}</p>
                    <h3 className="mt-2 font-semibold text-slate-900">{p.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="container-page"><FaqList faqs={homeFaqs} title="Denver Locksmith FAQs" /></div>

      <CtaBanner
        heading="Need a Denver Locksmith Right Now?"
        text={`Call ${siteConfig.name} for fast, friendly help with lockouts, lock changes and car keys anywhere in Thornton and the Denver metro area.`}
      />
    </>
  );
}
