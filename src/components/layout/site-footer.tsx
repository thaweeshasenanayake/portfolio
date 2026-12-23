import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-muted pb-8 text-sm">
      <Container>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border pt-4.5">
          <span>
            {siteConfig.name}, {siteConfig.location}
          </span>
          <a href="#top" className="underline underline-offset-4">
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
