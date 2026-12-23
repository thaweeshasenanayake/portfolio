"use server";

import { Resend } from "resend";
import { contactSchema, type ContactInput, type ContactResult } from "@/lib/contact-schema";
import { getMailConfig } from "@/lib/env";

export async function sendMessage(input: ContactInput): Promise<ContactResult> {
  const { data: message } = contactSchema.safeParse(input);
  if (!message) return "invalid";

  // Report success to bots so they don't try again.
  if (message.website) return "sent";

  const config = getMailConfig();
  if (!config) return "unavailable";

  try {
    const { error } = await new Resend(config.RESEND_API_KEY).emails.send({
      from: config.CONTACT_FROM,
      to: config.CONTACT_TO,
      replyTo: message.email,
      subject: `Portfolio message from ${message.name}`,
      text: `${message.message}\n\n${message.name}\n${message.email}`,
    });
    if (!error) return "sent";
    console.error("Resend refused a contact message:", error.name);
  } catch (error) {
    console.error("Could not send a contact message:", error);
  }
  return "failed";
}
