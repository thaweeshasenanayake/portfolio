import { Section, SectionTitle } from "@/components/ui/section";
import { services } from "@/content/services";

export function Services() {
  return (
    <Section id="services">
      <div className="grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <SectionTitle>Services</SectionTitle>
        <ul className="divide-y divide-border">
          {services.map(({ title, text }) => (
            <li
              key={title}
              className="grid gap-x-8 gap-y-1.5 py-6 first:pt-1.5 md:grid-cols-[1fr_1.1fr]"
            >
              <h3 className="text-[1.3125rem]/tight font-bold tracking-tight lg:text-[1.625rem]/tight">
                {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
