"use client";

import { motion } from "motion/react";
import { formatMoney, weeklyRevenue } from "@/content/demo-data";

const AXIS_START = 32000;
const AXIS_RANGE = 22000;

const line = `M${weeklyRevenue
  .map((value, week) => {
    const x = (week / (weeklyRevenue.length - 1)) * 100;
    const y = 94 - ((value - AXIS_START) / AXIS_RANGE) * 88;
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  })
  .join("L")}`;

export function RevenueChart({ delay }: { delay: number }) {
  return (
    <div className="relative mt-4 min-h-32 flex-1 border-b-2 border-foreground lg:min-h-55">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Weekly revenue rising from ${formatMoney(weeklyRevenue[0])} to ${formatMoney(weeklyRevenue[11])}`}
        className="absolute inset-0 size-full"
      >
        <motion.path
          d={`${line}L100 100L0 100Z`}
          className="fill-chart-fill"
          variants={{
            before: { opacity: 0 },
            after: { opacity: 1, transition: { duration: 0.6, delay: delay + 0.6 } },
          }}
        />
        <motion.path
          d={line}
          className="fill-none stroke-chart-line stroke-4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          variants={{
            before: { clipPath: "inset(-10% 100% -10% 0%)" },
            after: {
              clipPath: "inset(-10% 0% -10% 0%)",
              transition: { duration: 1.2, delay, ease: [0.6, 0, 0.2, 1] },
            },
          }}
        />
      </svg>
    </div>
  );
}
