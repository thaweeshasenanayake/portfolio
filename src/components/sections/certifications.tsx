import { Section, SectionTitle } from "@/components/ui/section";
import { certifications } from "@/content/certifications";
import { cn } from "@/lib/utils";

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionTitle>Certifications</SectionTitle>
      <ul className="mt-7 grid gap-3 md:grid-cols-6 lg:mt-11 lg:gap-5.5">
        {certifications.map(({ title, issuer, sample, url }) => (
          <li
            key={title}
            className={cn(
              "flex min-h-38 flex-col rounded-panel border-2 p-5 md:min-h-52 lg:p-7.5",
              sample
                ? "border-dashed border-border-strong md:col-span-3"
                : "border-transparent bg-muted md:col-span-2",
            )}
          >
            <span className="text-[0.9375rem] font-semibold">
              {sample ? "Sample, not earned yet" : "Earned"}
            </span>
            <h3 className="mt-auto pt-6 text-xl/tight font-bold tracking-tight lg:text-[1.625rem]/tight">
              {url ? (
                <a href={url} className="underline underline-offset-4">
                  {title}
                </a>
              ) : (
                title
              )}
            </h3>
            <p className="mt-1">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
