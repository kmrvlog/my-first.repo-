import { siteConfig } from "@/config/site";

export function TrustBar() {
  const items = [
    { k: siteConfig.is24x7 ? "24/7" : "Same day", v: "Emergency service" },
    { k: `${siteConfig.averageResponseMinutes} min`, v: "Average response" },
    siteConfig.foundingYear
      ? { k: `${new Date().getFullYear() - siteConfig.foundingYear}+ yrs`, v: "Local experience" }
      : { k: "Mobile", v: "We come to you" },
    siteConfig.rating ? { k: `${siteConfig.rating.value}★`, v: `${siteConfig.rating.count}+ reviews` } : { k: "Upfront", v: "Clear pricing" },
  ];
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((i) => (
        <li key={i.v} className="rounded-xl bg-white/10 p-4 text-center">
          <p className="text-2xl font-bold">{i.k}</p>
          <p className="text-sm text-brand-100">{i.v}</p>
        </li>
      ))}
    </ul>
  );
}
