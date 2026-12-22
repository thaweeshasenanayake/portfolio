import { ComponentBench } from "@/components/ComponentBench";
import { Experience } from "@/components/Experience";
import { FastTable } from "@/components/FastTable";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <FastTable />
        <ComponentBench />
        <Work />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
