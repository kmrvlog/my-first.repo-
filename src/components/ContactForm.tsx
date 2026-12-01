"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";

export function ContactForm({ services }: { services: string[] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { ok: false });

  if (state.ok) {
    return <p role="status" className="rounded-lg bg-green-50 p-6 font-medium text-green-800">Thanks! We&apos;ll call you back shortly. For emergencies, please phone us directly.</p>;
  }

  return (
    <form action={action} className="space-y-4">
      {/* Honeypot – bots fill this in, humans never see it */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Name</span>
          <input name="name" required autoComplete="name" className="input" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" className="input" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">Email (optional)</span>
        <input name="email" type="email" autoComplete="email" className="input" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Service needed</span>
        <select name="service" className="input">
          {services.map((s) => <option key={s}>{s}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-medium">Address / ZIP code</span>
        <input name="address" autoComplete="street-address" className="input" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Message</span>
        <textarea name="message" rows={4} className="input" />
      </label>
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full justify-center disabled:opacity-60">
        {pending ? "Sending…" : "Request a Callback"}
      </button>
    </form>
  );
}
