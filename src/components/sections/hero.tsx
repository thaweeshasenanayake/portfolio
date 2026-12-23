import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { highlights } from "@/content/career";

export function Hero() {
  return (
    <section>
      <Container className="grid gap-11 pt-8 pb-12 md:pt-12 md:pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-15.5 lg:pb-20">
        <div className="self-center">
          <p className="text-lg/tight font-bold text-accent lg:text-[1.375rem]">
            {siteConfig.role}
          </p>
          <h1 className="mt-3.5 text-display text-[2.125rem] md:text-[2.625rem] lg:text-[3.25rem] xl:text-[4.25rem]">
            {siteConfig.name}
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg/relaxed">
            I specialise in frontend architecture with React, Next.js and TypeScript, supported by
            full-stack experience in .NET, SQL Server and Azure. I started out in graphic design,
            and I still care about how a product looks and feels.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6.5 gap-y-2.5">
            <Button asChild>
              <a href="#contact">Get in touch</a>
            </Button>
            <a href="#experience" className="py-2.5 font-semibold underline underline-offset-4">
              View my experience
            </a>
          </div>
        </div>

        <dl className="flex flex-col divide-y divide-white/20 rounded-panel bg-primary px-6 py-3 text-primary-foreground lg:px-9.5 lg:py-5">
          {highlights.map(({ label, value }) => (
            <div key={label} className="flex flex-1 flex-col justify-center py-5">
              <dt className="text-[0.9375rem] text-white/80">{label}</dt>
              <dd className="text-lg/snug font-semibold lg:text-xl/snug">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
