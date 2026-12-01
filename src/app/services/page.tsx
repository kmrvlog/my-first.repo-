import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CtaBanner } from "@/components/CtaBanner";

const city = siteConfig.primaryMarket;
const { region } = siteConfig.address;

export const metadata = buildMetadata({
  title: `Locksmith Services in ${city}, ${region}`,
  description: `Residential, commercial and automotive locksmith services in ${city}, ${region} from ${siteConfig.name}. Based in Thornton and open 24/7. Call or book online.`,
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <section className="container-page pb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Locksmith Services in {city}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Whatever your lock, key or security problem, our Thornton-based team can help across Denver — usually the same day.</p>
        <div className="mt-10"><ServiceGrid services={services} /></div>
      </section>
      <CtaBanner />
    </>
  );
}
