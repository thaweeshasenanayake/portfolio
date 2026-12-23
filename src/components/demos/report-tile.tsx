"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ReportVersion = "before" | "after";

/** How far a tile has drifted from its grid slot, relative to its own size. */
export type Drift = { x: string; y: string; rotate: number; order: number };

/** Seconds until a tile has settled in its slot and its contents can animate. */
export const landingDelay = (order: number) => 0.5 + order * 0.13;

const tileVariants: Variants = {
  before: ({ x, y, rotate, order }: Drift) => ({
    x,
    y,
    rotate,
    scale: 0.94,
    transition: { type: "spring", stiffness: 120, damping: 12, delay: order * 0.03 },
  }),
  after: ({ order }: Drift) => ({
    x: "0%",
    y: "0%",
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 130, damping: 16, delay: 0.1 + order * 0.13 },
  }),
};

const windowVariants: Variants = {
  before: { opacity: 1, transition: { duration: 0.15 } },
  after: ({ order }: Drift) => ({
    opacity: 0,
    transition: { duration: 0.25, delay: 0.3 + order * 0.13 },
  }),
};

type ReportTileProps = {
  windowTitle: string;
  drift: Drift;
  before: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

/** Shows the clean tile, with the old report window on top until it fades away. */
export function ReportTile({
  windowTitle,
  drift,
  before,
  children,
  className,
  contentClassName,
}: ReportTileProps) {
  return (
    <motion.div className={cn("relative", className)} custom={drift} variants={tileVariants}>
      <div
        className={cn(
          "flex h-full flex-col rounded-panel border border-border bg-background p-3.5 lg:p-6",
          contentClassName,
        )}
      >
        {children}
      </div>
      {/* The old software look uses its own colours on purpose, not the brand tokens. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex flex-col overflow-hidden border-2 [border-style:outset] border-[#f4f2ec] bg-[#d5d2ca] font-[Arial,Helvetica,sans-serif] text-[0.8125rem]/tight text-[#111] shadow-[10px_14px_0_#00000040]"
        custom={drift}
        variants={windowVariants}
      >
        <div className="truncate bg-[#6b7788] px-2 py-1.5 font-bold text-white">{windowTitle}</div>
        <div className="m-1.5 flex-1 overflow-hidden border-2 [border-style:inset] border-[#f4f2ec] bg-white p-1.5">
          {before}
        </div>
      </motion.div>
    </motion.div>
  );
}
