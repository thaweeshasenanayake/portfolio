import { MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { Button } from "@/components/ui/button";
import { Section, SectionTitle } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

const links = [
  { label: "LinkedIn", href: siteConfig.links.linkedin },
  { label: "GitHub", href: siteConfig.links.github },
  { label: "Upwork", href: siteConfig.links.upwork },
];

export function Contact() {
  return (
    <Section id="contact" tone="muted">
      <div className="grid gap-x-24 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionTitle>Contact</SectionTitle>
          <p className="mt-4.5 max-w-[44ch]">
            Write to me about a project, a role or a question. Messages from this form come straight
            to me.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-7 block w-fit max-w-full text-lg font-bold tracking-tight wrap-anywhere underline underline-offset-4 lg:text-2xl"
          >
            {siteConfig.email}
          </a>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <CopyEmailButton />
            {siteConfig.whatsapp && (
              <Button asChild variant="outline" size="small">
                <a href={`https://wa.me/${siteConfig.whatsapp}`}>
                  <MessageCircle aria-hidden />
                  Message on WhatsApp
                </a>
              </Button>
            )}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="block py-2.5 font-semibold underline underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
