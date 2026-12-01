import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CtaBanner } from "@/components/CtaBanner";

const { city, region } = siteConfig.address;

export const metadata = buildMetadata({
  title: `Locksmith Services in ${city}, ${region}`,
  description: `Residential, commercial, automotive and emergency locksmith services in ${city}, ${region}. Licensed, insured and available ${siteConfig.is24x7 ? "24/7" : "7 days"}.`,
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <section className="container-page pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Locksmith Services in {city}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Whatever your lock, key or security problem, our local team can help — usually the same day.</p>
        <div className="mt-10"><ServiceGrid services={services} /></div>
      </section>
      <CtaBanner />
    </>
  );
}
