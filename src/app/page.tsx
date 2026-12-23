import { Certifications } from "@/components/Certifications";
import { ComponentBench } from "@/components/ComponentBench";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FastTable } from "@/components/FastTable";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReportRedesign } from "@/components/ReportRedesign";
import { Services } from "@/components/Services";
import { Technologies } from "@/components/Technologies";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Technologies />
        <Work />
        <Services />
        <ReportRedesign />
        <FastTable />
        <ComponentBench />
        <Certifications />
      </main>
      <Contact />
    </div>
  );
}
