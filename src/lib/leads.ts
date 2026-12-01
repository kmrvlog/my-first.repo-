import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { normalizeUrl } from "./url";

export type Lead = {
  source: "booking" | "contact";
  name: string;
  phone: string;
  email?: string;
  service?: string;
  address?: string;
  zip?: string;
  date?: string;
  time?: string;
  urgency?: string;
  message?: string;
};

const LABELS: Record<keyof Omit<Lead, "source">, string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  service: "Service",
  urgency: "Urgency",
  date: "Preferred date",
  time: "Preferred time",
  address: "Address",
  zip: "ZIP code",
  message: "Message",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Reads and sanitises a lead from submitted form data. */
export function leadFromForm(source: Lead["source"], fd: FormData): Lead {
  const get = (k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
  return {
    source,
    name: get("name"),
    phone: get("phone", 50),
    email: get("email").toLowerCase(),
    service: get("service"),
    urgency: get("urgency"),
    date: get("date", 20),
    time: get("time", 50),
    address: get("address", 300),
    zip: get("zip", 20),
    message: get("message", 5000),
  };
}

/** Lead recipient – always lowercase. Override with LEAD_TO_EMAIL if needed. */
export const leadRecipient = (process.env.LEAD_TO_EMAIL || siteConfig.leadEmail).trim().toLowerCase();

/**
 * Delivers a lead by email (SMTP) and/or to WordPress.
 * - SMTP (recommended): set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS.
 *   Works with a Hostinger mailbox (smtp.hostinger.com, port 465) or a Gmail app password.
 * - WordPress: the bundled plugin stores the lead under "Leads" and, if SMTP
 *   was not used, emails it to the same address with wp_mail().
 * Returns true if at least one channel succeeded.
 */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const rows = (Object.keys(LABELS) as (keyof typeof LABELS)[]).filter((k) => lead[k]);
  const subjectWho = `${lead.name}${lead.service ? ` – ${lead.service}` : ""}`;
  const subject = `New ${lead.source === "booking" ? "booking" : "enquiry"}: ${subjectWho}`;
  const text = rows.map((k) => `${LABELS[k]}: ${lead[k]}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">${esc(subject)}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map((k) => `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">${LABELS[k]}</td><td style="padding:6px 12px">${esc(String(lead[k])).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;color:#666">Sent from the ${esc(siteConfig.name)} website.</p>`;

  let emailed = false;
  let stored = false;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: `"${siteConfig.name} Website" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to: leadRecipient,
        replyTo: lead.email || undefined,
        subject,
        text,
        html,
      });
      emailed = true;
    } catch (err) {
      console.error("[leads] SMTP send failed:", err);
    }
  }

  const wp = normalizeUrl(process.env.WORDPRESS_URL);
  if (wp) {
    try {
      const res = await fetch(`${wp}/wp-json/locksmith/v1/lead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Lead-Secret": process.env.REVALIDATE_SECRET || "",
          "X-Lead-Emailed": emailed ? "1" : "0",
        },
        body: JSON.stringify(lead),
        cache: "no-store",
      });
      stored = res.ok;
      if (!res.ok) console.error(`[leads] WordPress responded ${res.status}`);
    } catch (err) {
      console.error("[leads] WordPress request failed:", err);
    }
  }

  if (!emailed && !stored) {
    console.error("[leads] Lead NOT delivered – configure SMTP_* or WORDPRESS_URL.", lead);
  }
  return emailed || stored;
}
