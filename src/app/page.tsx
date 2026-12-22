import { Certifications } from "@/components/Certifications";
import { ComponentBench } from "@/components/ComponentBench";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FastTable } from "@/components/FastTable";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <Services />
        <FastTable />
        <ComponentBench />
        <Work />
        <Stack />
        <Experience />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
