"use server";

export type Field = "name" | "email" | "company" | "offer" | "country" | "language" | "message";
export type ContactState = {
  status: "idle" | "success" | "error" | "invalid";
  fields?: Partial<Record<Field, string>>;
  errors?: Partial<Record<Field, "required" | "invalidEmail">>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends the discovery-call request by e-mail through Resend's HTTP API.
 * Needs RESEND_API_KEY, CONTACT_INBOX and CONTACT_FROM (see .env.example).
 */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (key: string) => String(form.get(key) ?? "").trim().slice(0, 4000);
  const fields: Record<Field, string> = {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    offer: get("offer"),
    country: get("country"),
    language: get("language"),
    message: get("message"),
  };

  // Honeypot: real visitors never fill this hidden field.
  if (get("website")) return { status: "success", fields: { language: fields.language } };

  const errors: ContactState["errors"] = {};
  if (!fields.name) errors.name = "required";
  if (!fields.email) errors.email = "required";
  else if (!EMAIL.test(fields.email)) errors.email = "invalidEmail";
  if (!fields.message) errors.message = "required";
  if (Object.keys(errors).length) return { status: "invalid", fields, errors };

  const { RESEND_API_KEY, CONTACT_INBOX } = process.env;
  const CONTACT_FROM = process.env.CONTACT_FROM || "DoopDrex <contact@doopdrex.com>";
  if (!RESEND_API_KEY || !CONTACT_INBOX || !CONTACT_FROM) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_INBOX or CONTACT_FROM is missing.");
    return { status: "error", fields };
  }

  const locale = get("locale") || "?";
  const details = [
    `${fields.name} <${fields.email}>`,
    fields.company && `Company: ${fields.company}`,
    fields.offer && `Interest: ${fields.offer}`,
    fields.country && `Country / time zone: ${fields.country}`,
    `Call language: ${fields.language || "-"} · Site language: ${locale} · From: ${get("source") || "-"}`,
  ].filter(Boolean);
  const lines = [...details, "", fields.message];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_INBOX,
      reply_to: fields.email,
      subject: `[${locale.toUpperCase()}] Discovery call · ${fields.name}${fields.company ? ` (${fields.company})` : ""}`,
      text: lines.join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend answered", res.status, await res.text());
    return { status: "error", fields };
  }
  return { status: "success", fields: { language: fields.language } };
}
