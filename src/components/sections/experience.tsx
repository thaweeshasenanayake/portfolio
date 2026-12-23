import { Section, SectionTitle } from "@/components/ui/section";
import { background, roles } from "@/content/career";
import { TimelineBar } from "./timeline-bar";

export function Experience() {
  return (
    <Section id="experience">
      <SectionTitle>Experience</SectionTitle>
      <ol className="mt-8 grid gap-3.5 lg:mt-13">
        {roles.map((role, index) => (
          <li
            key={role.title}
            className="grid items-center gap-x-8 gap-y-1.5 md:grid-cols-[1fr_2.6fr]"
          >
            <div>
              <h3 className="text-[1.1875rem]/tight font-bold">{role.title}</h3>
              <p>{role.dates}</p>
            </div>
            <TimelineBar
              start={role.start}
              months={role.months}
              current={index === 0}
              order={roles.length - 1 - index}
            />
          </li>
        ))}
      </ol>
      <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-3 lg:mt-16">
        {background.map(({ title, text }) => (
          <div key={title}>
            <h3 className="mb-2 text-xl/tight font-bold">{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
