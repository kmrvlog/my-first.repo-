import type { Testimonial } from "@/lib/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((t) => (
        <li key={t.name} className="card">
          <p className="text-accent-500" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</p>
          <blockquote className="mt-3 text-slate-700">“{t.text}”</blockquote>
          <p className="mt-4 text-sm font-semibold text-slate-900">
            {t.name}
            {t.location && <span className="font-normal text-slate-500"> · {t.location}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
