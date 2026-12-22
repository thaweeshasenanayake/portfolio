"use client";

import { useState, useTransition, type FormEvent } from "react";
import { sendMessage } from "@/app/actions";
import { limits, type SendResult } from "@/lib/contact";
import { profile } from "@/lib/profile";
import styles from "./Contact.module.css";

const replies: Record<SendResult, string> = {
  sent: "Thank you. Your message is in my inbox, and I'll reply by email.",
  invalid: "Please check your name, email address and message, then send it again.",
  unavailable: "Direct sending isn't available right now. You can send the same message by email.",
  failed: "Your message didn't go through. Try again, or send the same message by email.",
};

export function ContactForm() {
  const [result, setResult] = useState<SendResult | null>(null);
  const [emailLink, setEmailLink] = useState("");
  const [sending, startSending] = useTransition();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);

    startSending(async () => {
      let outcome: SendResult;
      try {
        outcome = await sendMessage(form);
      } catch {
        outcome = "failed";
      }
      if (outcome === "sent") element.reset();
      setEmailLink(
        `mailto:${profile.email}?subject=${encodeURIComponent(`Message from ${form.get("name")}`)}&body=${encodeURIComponent(String(form.get("message")))}`,
      );
      setResult(outcome);
    });
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.pair}>
        <label>
          Your name
          <input name="name" autoComplete="name" maxLength={limits.name} required />
        </label>
        <label>
          Your email
          <input name="email" type="email" autoComplete="email" maxLength={limits.email} required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={6} maxLength={limits.text} required />
      </label>
      <input className={styles.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden />
      <button type="submit" className="button" disabled={sending}>
        {sending ? "Sending..." : "Send message"}
      </button>
      <p role="status">
        {result && replies[result]}
        {(result === "unavailable" || result === "failed") && (
          <>
            {" "}
            <a href={emailLink}>Open in my email app</a>
          </>
        )}
      </p>
    </form>
  );
}
