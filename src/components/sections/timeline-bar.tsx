"use client";

import { motion, MotionConfig } from "motion/react";
import { timelineMonths } from "@/content/career";
import { cn } from "@/lib/utils";

const share = (months: number) => `${(months / timelineMonths) * 100}%`;

type TimelineBarProps = {
  start: number;
  months: number;
  current: boolean;
  /** Position in the reveal, starting with the earliest role. */
  order: number;
};

export function TimelineBar({ start, months, current, order }: TimelineBarProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="relative h-7.5 rounded-md bg-muted md:h-11.5">
        <motion.div
          className={cn(
            "absolute inset-y-0 origin-left rounded-md bg-accent",
            current && "bg-highlight",
          )}
          style={{ left: share(start), width: share(months) }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: order * 0.18, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </MotionConfig>
  );
}
