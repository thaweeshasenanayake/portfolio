"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type CountUpProps = {
  value: number;
  format: (value: number) => string;
  active: boolean;
  delay: number;
};

export function CountUp({ value, format, active, delay }: CountUpProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.1,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      },
    });
    return () => controls.stop();
  }, [active, delay, format, reduceMotion, value]);

  return (
    <strong
      ref={ref}
      className="text-2xl/tight tracking-tight tabular-nums md:text-3xl/tight lg:text-[2.75rem]/tight"
    >
      {format(value)}
    </strong>
  );
}
