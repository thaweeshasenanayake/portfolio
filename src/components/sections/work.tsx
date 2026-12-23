import { Section, SectionTitle } from "@/components/ui/section";
import { TaxIllustration } from "./tax-illustration";

const facts = [
  "Product design and development",
  "Built with Next.js",
  "Covers more than one tax year",
];

export function Work() {
  return (
    <Section id="work">
      <div className="grid items-center gap-x-20 gap-y-9 md:grid-cols-[1.3fr_1fr]">
        <TaxIllustration />
        <div>
          <SectionTitle>My Tax Advisor</SectionTitle>
          <p className="mt-4.5 mb-3.5 inline-block rounded-full bg-primary px-3 py-0.5 text-[0.9375rem] font-bold text-primary-foreground">
            In progress
          </p>
          <p>
            A personal project for people in Sri Lanka who earn in US dollars. It works out their
            income tax and lays the numbers out on a simple dashboard.
          </p>
          <ul className="mt-5.5 divide-y divide-border-strong border-y border-border-strong">
            {facts.map((fact) => (
              <li key={fact} className="py-2.5">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
