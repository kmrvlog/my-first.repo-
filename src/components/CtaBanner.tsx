import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PhoneLink } from "./PhoneLink";

export function CtaBanner({ heading, text }: { heading?: string; text?: string }) {
  return (
    <section className="bg-brand-900 py-14 text-white">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-bold">{heading ?? "Locked out? Help is minutes away."}</h2>
        <p className="max-w-2xl text-brand-100">
          {text ?? `Call ${siteConfig.name} now for a fast, upfront quote. Average arrival time ${siteConfig.averageResponseMinutes} minutes.`}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <PhoneLink className="btn-primary text-lg" label={`Call ${siteConfig.phone}`} />
          <Link href="/contact" className="btn-outline-light">Request a Callback</Link>
        </div>
      </div>
    </section>
  );
}
