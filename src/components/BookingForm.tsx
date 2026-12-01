"use client";

import { useActionState } from "react";
import { submitBooking, type ContactState } from "@/app/contact/actions";

export function BookingForm({ services, phone, phoneE164 }: { services: string[]; phone: string; phoneE164: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitBooking, { ok: false });

  if (state.ok) {
    return (
      <div role="status" className="rounded-xl bg-green-50 p-6 text-green-900">
        <p className="text-lg font-bold">Thank you — your booking request was sent!</p>
        <p className="mt-2">We will call you shortly to confirm the time. If you are locked out right now, please call <a href={`tel:${phoneE164}`} className="font-semibold underline">{phone}</a>.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-medium">Full name *</span><input name="name" required autoComplete="name" className="input" /></label>
        <label className="block"><span className="text-sm font-medium">Phone *</span><input name="phone" type="tel" required autoComplete="tel" className="input" /></label>
      </div>
      <label className="block"><span className="text-sm font-medium">Email</span><input name="email" type="email" autoComplete="email" className="input" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Service *</span>
          <select name="service" required className="input">
            {services.map((s) => <option key={s}>{s}</option>)}
            <option>Lockout (home, business or car)</option>
            <option>Rekeying</option>
            <option>Other</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">How urgent?</span>
          <select name="urgency" className="input">
            <option>As soon as possible</option>
            <option>Today</option>
            <option>This week</option>
            <option>Flexible</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-medium">Preferred date</span><input name="date" type="date" className="input" /></label>
        <label className="block">
          <span className="text-sm font-medium">Preferred time</span>
          <select name="time" className="input">
            <option>Any time</option>
            <option>Morning (8am–12pm)</option>
            <option>Afternoon (12pm–5pm)</option>
            <option>Evening (5pm–9pm)</option>
            <option>Night (after 9pm)</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
        <label className="block"><span className="text-sm font-medium">Service address</span><input name="address" autoComplete="street-address" className="input" /></label>
        <label className="block"><span className="text-sm font-medium">ZIP code</span><input name="zip" inputMode="numeric" autoComplete="postal-code" className="input" /></label>
      </div>
      <label className="block"><span className="text-sm font-medium">Tell us about the job</span><textarea name="message" rows={4} className="input" placeholder="e.g. Rekey 3 exterior doors, or car make/model/year for car keys" /></label>
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full justify-center text-lg disabled:opacity-60">
        {pending ? "Sending…" : "Book My Locksmith"}
      </button>
      <p className="text-center text-xs text-slate-500">We only use your details to respond to your booking.</p>
    </form>
  );
}
