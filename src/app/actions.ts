"use server";

export type TrialFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "age", string>>;
};

const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;

export async function registerTrial(
  _prev: TrialFormState,
  formData: FormData,
): Promise<TrialFormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: "Thanks! We'll be in touch soon." };
  }

  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const phone = String(formData.get("phone") ?? "").replace(/\s+/g, "").slice(0, 20);
  const age = String(formData.get("age") ?? "").trim().slice(0, 20);
  const slot = String(formData.get("slot") ?? "").trim().slice(0, 60);
  const notes = String(formData.get("notes") ?? "").trim().slice(0, 500);
  const source = String(formData.get("source") ?? "").trim().slice(0, 30);

  const errors: TrialFormState["errors"] = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!PHONE_RE.test(phone)) errors.phone = "Please enter a valid 10-digit mobile number.";
  if (!age) errors.age = "Please choose an age group.";
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  const lead = { name, phone, age, slot, notes, source, at: new Date().toISOString() };

  // Forward the lead to a webhook (Google Apps Script, Zapier, Make, CRM…)
  // Set LEAD_WEBHOOK_URL in .env.local to enable.
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[trial-lead] webhook failed", err);
      return {
        status: "error",
        message: "Something went wrong. Please try again or message us on WhatsApp.",
      };
    }
  } else {
    console.log("[trial-lead]", lead);
  }

  return {
    status: "success",
    message: `Thanks ${name.split(" ")[0]}! We'll call you within 24 hours to confirm your free class.`,
  };
}
