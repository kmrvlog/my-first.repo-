import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";
import { PhoneLink } from "@/components/PhoneLink";

export const metadata = buildMetadata({
  title: "Book a Denver Locksmith Online",
  description: `Book a Denver locksmith online with ${siteConfig.name}. Schedule lock changes, rekeying, smart locks, commercial work or car keys in Thornton.`,
  path: "/booking",
});

export default async function BookingPage() {
  const services = await getServices();
  return (
    <>
      <Breadcrumbs items={[{ name: "Book Online", path: "/booking" }]} />
      <section className="container-page grid gap-10 pb-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Book a Denver Locksmith Online</h1>
          <p className="mt-4 text-lg text-slate-600">
            Use this form to book a locksmith in Denver, Thornton and nearby areas. Tell us what you need, and we will call you back to confirm the time and price.
          </p>
          <div className="mt-6 rounded-xl border-l-4 border-accent-500 bg-amber-50 p-5">
            <p className="font-semibold text-slate-900">Locked out right now?</p>
            <p className="mt-1 text-slate-700">Do not wait for a callback. Call us and we will send a technician straight away.</p>
            <PhoneLink className="btn-primary mt-4" label={`Call ${siteConfig.phone}`} />
          </div>
          <ul className="mt-8 space-y-3 text-slate-700">
            <li>✅ Open 24 hours a day, 7 days a week</li>
            <li>✅ Clear price before any work starts</li>
            <li>✅ Mobile service — we come to you</li>
            <li>✅ Homes, businesses and vehicles</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="text-xl font-bold text-slate-900">Request your appointment</h2>
          <div className="mt-6">
            <BookingForm services={services.map((s) => s.title)} phone={siteConfig.phone} phoneE164={siteConfig.phoneE164} />
          </div>
        </div>
      </section>
    </>
  );
}
