"use client";

import { motion, MotionConfig, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Section, SectionTitle } from "@/components/ui/section";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { ReportTiles } from "./report-tiles";
import type { ReportVersion } from "./report-tile";

const versions = [
  { value: "before", label: "Before" },
  { value: "after", label: "After" },
] as const;

export function ReportRedesign() {
  const scene = useRef<HTMLDivElement>(null);
  const seen = useInView(scene, { once: true, amount: 0.45 });
  const [chosen, setChosen] = useState<ReportVersion | null>(null);
  const version = chosen ?? (seen ? "after" : "before");

  return (
    <Section id="demos" tone="muted" className="overflow-clip pb-24 lg:pb-34">
      <div className="mb-8 grid items-end gap-x-14 gap-y-5 lg:mb-12 lg:grid-cols-[1.2fr_1fr]">
        <SectionTitle>From raw report to clear dashboard</SectionTitle>
        <div>
          <p>
            The same numbers, before and after. Switch between them to see what structure and
            hierarchy change. The data is made up for this demo.
          </p>
          <SegmentedControl
            label="Version shown"
            options={versions}
            value={version}
            onValueChange={setChosen}
            className="mt-4 w-fit *:px-6"
          />
        </div>
      </div>
      <MotionConfig reducedMotion="user">
        <motion.div ref={scene} initial="before" animate={version}>
          <ReportTiles version={version} />
        </motion.div>
      </MotionConfig>
    </Section>
  );
}
