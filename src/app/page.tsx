import { ComponentPlayground } from "@/components/demos/component-playground";
import { OrdersTable } from "@/components/demos/orders-table";
import { ReportRedesign } from "@/components/demos/report-redesign";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Technologies } from "@/components/sections/technologies";
import { Work } from "@/components/sections/work";

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <Hero />
        <Experience />
        <Technologies />
        <Work />
        <Services />
        <ReportRedesign />
        <OrdersTable />
        <ComponentPlayground />
        <Certifications />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
