"use server";

export type ContactState = { ok: boolean; error?: string };

/**
 * Sends the lead to WordPress (endpoint added by wordpress/locksmith-headless.php),
 * which stores it under "Leads" in wp-admin and emails the site admin.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (formData.get("company")) return { ok: true }; // honeypot hit – silently drop

  const lead = {
    name: String(formData.get("name") || "").trim().slice(0, 200),
    phone: String(formData.get("phone") || "").trim().slice(0, 50),
    email: String(formData.get("email") || "").trim().slice(0, 200),
    service: String(formData.get("service") || "").trim().slice(0, 200),
    location: String(formData.get("location") || "").trim().slice(0, 200),
    message: String(formData.get("message") || "").trim().slice(0, 5000),
  };

  if (!lead.name || !lead.phone) return { ok: false, error: "Please enter your name and phone number." };

  const wp = process.env.WORDPRESS_URL?.replace(/\/$/, "");
  if (!wp) {
    console.warn("[contact] WORDPRESS_URL not set – lead not delivered:", lead);
    return { ok: true };
  }

  try {
    const res = await fetch(`${wp}/wp-json/locksmith/v1/lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Lead-Secret": process.env.REVALIDATE_SECRET || "" },
      body: JSON.stringify(lead),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`WordPress responded ${res.status}`);
    return { ok: true };
  } catch (err) {
    console.error("[contact] failed to submit lead:", err);
    return { ok: false, error: "Sorry, something went wrong. Please call us instead." };
  }
}
