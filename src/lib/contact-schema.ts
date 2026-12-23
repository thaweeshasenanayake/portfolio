import { z } from "zod";

/** Shared by the form in the browser and the action on the server. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(100, "Use 100 characters or fewer.")
    // A line break here could otherwise end up in the email subject.
    .transform((name) => name.replace(/\s+/g, " ")),
  email: z.email("Enter a valid email address.").max(200, "Use 200 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Write a short message.")
    .max(5000, "Use 5,000 characters or fewer."),
  /** Hidden from people. A value means a bot filled in the form. */
  website: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;

export type ContactResult = "sent" | "invalid" | "unavailable" | "failed";
