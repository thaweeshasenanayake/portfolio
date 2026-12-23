"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { sendMessage } from "@/actions/send-message";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactInput, type ContactResult } from "@/lib/contact-schema";

const replies: Record<ContactResult, string> = {
  sent: "Thank you. Your message is in my inbox, and I'll reply by email.",
  invalid: "Please check your details and send the message again.",
  unavailable: "Direct sending isn't available right now. You can send the same message by email.",
  failed: "Your message didn't go through. Try again, or send the same message by email.",
};

function createEmailLink({ name, message }: ContactInput) {
  const subject = encodeURIComponent(`Message from ${name}`);
  return `mailto:${siteConfig.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
}

export function ContactForm() {
  const [outcome, setOutcome] = useState<{ result: ContactResult; emailLink: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await sendMessage(values).catch(() => "failed" as const);
    if (result === "sent") reset();
    setOutcome({ result, emailLink: createEmailLink(values) });
  });

  const offerEmail = outcome?.result === "unavailable" || outcome?.result === "failed";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative grid content-start gap-4.5 rounded-panel border border-border bg-background p-5 lg:p-9"
    >
      <div className="grid gap-4.5 sm:grid-cols-2">
        <FormField label="Your name" error={errors.name?.message}>
          <input autoComplete="name" {...register("name")} />
        </FormField>
        <FormField label="Your email" error={errors.email?.message}>
          <input type="email" autoComplete="email" {...register("email")} />
        </FormField>
      </div>
      <FormField label="Message" error={errors.message?.message}>
        <textarea rows={6} {...register("message")} />
      </FormField>
      <input
        aria-hidden
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        {...register("website")}
      />
      <Button type="submit" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? (
          <LoaderCircle aria-hidden className="motion-safe:animate-spin" />
        ) : (
          <Send aria-hidden />
        )}
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>
      <p role="status" className="empty:hidden">
        {outcome && replies[outcome.result]}
        {offerEmail && (
          <a href={outcome?.emailLink} className="ml-1 font-semibold underline underline-offset-4">
            Open in my email app
          </a>
        )}
      </p>
    </form>
  );
}
