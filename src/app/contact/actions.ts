"use server";

import { deliverLead, leadFromForm } from "@/lib/leads";

export type ContactState = { ok: boolean; error?: string };

async function handle(source: "booking" | "contact", formData: FormData): Promise<ContactState> {
  if (formData.get("company")) return { ok: true }; // honeypot hit – silently drop
  const lead = leadFromForm(source, formData);
  if (!lead.name || !lead.phone) return { ok: false, error: "Please enter your name and phone number." };
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return { ok: false, error: "Please check your email address." };
  const ok = await deliverLead(lead);
  return ok ? { ok: true } : { ok: false, error: "Sorry, we couldn't send your request. Please call us instead." };
}

export async function submitContact(_prev: ContactState, formData: FormData) {
  return handle("contact", formData);
}

export async function submitBooking(_prev: ContactState, formData: FormData) {
  return handle("booking", formData);
}
