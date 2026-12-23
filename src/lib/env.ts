import "server-only";
import { z } from "zod";

const mailSchema = z.object({
  RESEND_API_KEY: z.string().min(1),
  CONTACT_TO: z.email(),
  CONTACT_FROM: z
    .string()
    .optional()
    .transform((from) => from || "Portfolio <onboarding@resend.dev>"),
});

/** Returns the mail settings, or null when the site runs without them. */
export function getMailConfig() {
  const { data } = mailSchema.safeParse(process.env);
  return data ?? null;
}
