import Image from "next/image";
import { Section, SectionTitle } from "@/components/ui/section";
import { technologies, technologyGroups } from "@/content/technologies";

export function Technologies() {
  return (
    <Section id="technologies" tone="muted">
      <SectionTitle>Technologies</SectionTitle>
      <div className="mt-3 divide-y divide-border">
        {technologyGroups.map(({ title, text, items }) => (
          <div key={title} className="grid gap-x-20 gap-y-5 py-8 md:grid-cols-[1fr_1.7fr]">
            <div>
              <h3 className="mb-1.5 text-[1.3125rem]/tight font-bold">{title}</h3>
              <p>{text}</p>
            </div>
            <ul className="grid grid-cols-3 gap-2 lg:grid-cols-5 lg:gap-3">
              {items.map((item) => {
                const { name, logo } = technologies[item];
                return (
                  <li
                    key={item}
                    className="grid justify-items-center gap-3 rounded-xl border border-border bg-background px-2 pt-5.5 pb-4 text-center text-sm font-semibold transition hover:-translate-y-0.5 hover:border-highlight motion-reduce:transition-none lg:text-[0.9375rem]"
                  >
                    <Image src={logo} alt="" width={44} height={44} className="size-11" />
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
