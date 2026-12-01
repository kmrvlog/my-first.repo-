import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { PhoneLink } from "@/components/PhoneLink";

const { city, region } = siteConfig.address;

export const metadata = buildMetadata({
  title: `Contact Your Local ${city} Locksmith`,
  description: `Call ${siteConfig.phone} or request a callback from ${siteConfig.name}, ${siteConfig.address.street}, ${city}, ${region}.`,
  path: "/contact",
});

export default async function ContactPage() {
  const services = await getServices();
  const a = siteConfig.address;
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <section className="container-page grid gap-10 pb-16 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Contact {siteConfig.name}</h1>
          <p className="mt-4 text-lg text-slate-600">For emergencies, calling is fastest. For quotes and non-urgent work, send us a message and we&apos;ll call you back.</p>
          <PhoneLink className="btn-primary mt-6 text-lg" label={`Call ${siteConfig.phone}`} />
          <address className="card mt-8 not-italic">
            <p className="font-semibold text-slate-900">{siteConfig.name}</p>
            <p className="mt-1 text-slate-600">{a.street}<br />{a.city}, {a.region} {a.postalCode}</p>
            <p className="mt-3 text-slate-600">Phone: <a href={`tel:${siteConfig.phoneE164}`} className="text-brand-700">{siteConfig.phone}</a><br />Email: <a href={`mailto:${siteConfig.email}`} className="text-brand-700">{siteConfig.email}</a></p>
            <p className="mt-3 text-slate-600">{siteConfig.is24x7 ? "Open 24 hours, 7 days a week" : "See footer for opening hours"}</p>
          </address>
          <iframe title={`Map showing ${siteConfig.name}`} src={siteConfig.mapEmbedUrl} className="mt-8 h-72 w-full rounded-xl border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <div className="card self-start">
          <h2 className="text-xl font-bold text-slate-900">Request a callback</h2>
          <div className="mt-6"><ContactForm services={services.map((s) => s.title)} /></div>
        </div>
      </section>
    </>
  );
}
