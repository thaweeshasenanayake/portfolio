import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { Logo } from "./logo";

export function SiteHeader() {
  return (
    <header className="z-10 border-b border-border bg-background md:sticky md:top-0">
      <Container className="flex flex-wrap items-center gap-x-7 py-2.5">
        <a
          href="#top"
          className="group mr-auto flex items-center gap-3.5 py-1 text-lg font-bold tracking-tight"
        >
          <Logo />
          {siteConfig.name}
        </a>
        <nav
          aria-label="Main"
          className="flex w-full justify-between gap-2.5 md:w-auto md:justify-start md:gap-6"
        >
          {siteConfig.navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="py-2.5 text-base font-semibold underline-offset-4 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
