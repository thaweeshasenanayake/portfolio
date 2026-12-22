export type SendResult = "sent" | "invalid" | "unavailable" | "failed";

export const limits = { name: 100, email: 200, text: 5000 };

const read = (form: FormData, field: string) => String(form.get(field) ?? "").trim();

/** Returns the cleaned message, or null if a field is missing, too long or not an email address. */
export function validateMessage(form: FormData) {
  // Line breaks in a name could otherwise end up in the email subject.
  const name = read(form, "name").replace(/\s+/g, " ");
  const email = read(form, "email");
  const text = read(form, "message");

  const valid =
    name.length > 0 &&
    name.length <= limits.name &&
    email.length <= limits.email &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    text.length > 0 &&
    text.length <= limits.text;

  return valid ? { name, email, text } : null;
}
