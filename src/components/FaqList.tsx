import type { FAQ } from "@/lib/types";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function FaqList({ faqs, title = "Frequently Asked Questions", withSchema = true }: { faqs: FAQ[]; title?: string; withSchema?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section className="py-12" aria-labelledby="faq-heading">
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
      <h2 id="faq-heading" className="section-title">{title}</h2>
      <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.map((f) => (
          <details key={f.question} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
              {f.question}
              <span className="text-brand-700 transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-slate-600">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
