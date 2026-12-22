"use server";

import { validateMessage, type SendResult } from "@/lib/contact";

export async function sendMessage(form: FormData): Promise<SendResult> {
  // People never see this field, so a value means a bot filled it in.
  if (form.get("website")) return "sent";

  const message = validateMessage(form);
  if (!message) return "invalid";

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return "unavailable";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [CONTACT_TO],
        reply_to: message.email,
        subject: `Portfolio message from ${message.name}`,
        text: `${message.text}\n\n${message.name}\n${message.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    console.error(`Resend refused a contact message with status ${response.status}`);
  } catch (error) {
    console.error("Could not reach Resend", error);
  }
  return "failed";
}
