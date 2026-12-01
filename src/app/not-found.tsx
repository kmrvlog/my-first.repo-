import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-4 text-slate-600">Sorry, we couldn&apos;t find that page. Need a locksmith urgently?</p>
      <div className="mt-8 flex justify-center gap-3">
        <PhoneLink className="btn-primary" />
        <Link href="/" className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold">Go home</Link>
      </div>
    </section>
  );
}
