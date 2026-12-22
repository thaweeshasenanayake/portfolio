"use client";

import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { profile } from "@/lib/profile";
import { DashboardTiles } from "./DashboardTiles";
import { Logo } from "./Logo";
import styles from "./Hero.module.css";

export type Phase = "broken" | "rescued";

/** Where each headline word sits before it is pulled into line. */
const words = [
  { text: "I", x: -6, y: 14, rotate: -14 },
  { text: "build", x: 10, y: -12, rotate: 7 },
  { text: "and", x: -8, y: 16, rotate: -9 },
  { text: "rescue", x: 12, y: 10, rotate: 5 },
  { text: "React", x: -10, y: -14, rotate: -6 },
  { text: "dashboards", x: 14, y: 16, rotate: 4 },
];

const word: Variants = {
  broken: (place: (typeof words)[number]) => ({
    x: place.x,
    y: place.y,
    rotate: place.rotate,
    transition: { type: "spring", stiffness: 160, damping: 13 },
  }),
  rescued: { x: 0, y: 0, rotate: 0, transition: { type: "spring", stiffness: 210, damping: 17 } },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("broken");
  const tiltX = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });

  useEffect(() => {
    const timer = setTimeout(() => setPhase("rescued"), reduceMotion ? 0 : 1500);
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -7);
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 9);
  };

  const settle = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const rescued = phase === "rescued";

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={styles.hero}
        initial="broken"
        animate={phase}
        onPointerMove={tilt}
        onPointerLeave={settle}
      >
        <header className={`wrap ${styles.header}`}>
          <a className={styles.name} href="#top">
            <Logo />
            {profile.name}
          </a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#technologies">Technologies</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className={`wrap ${styles.intro}`}>
          <motion.h1
            aria-label={words.map(({ text }) => text).join(" ")}
            transition={{ staggerChildren: 0.06 }}
            variants={{
              broken: { transition: { staggerChildren: 0.03 } },
              rescued: { transition: { staggerChildren: 0.07 } },
            }}
          >
            {words.map((place) => (
              <motion.span aria-hidden key={place.text} custom={place} variants={word}>
                {place.text}
              </motion.span>
            ))}
          </motion.h1>
          <div>
            <p>
              I&apos;m a senior software engineer working in React, Next.js and TypeScript. I
              started out in graphic design, so I care how a screen looks as much as how it runs.
            </p>
            <a className="button" href="#contact">
              Contact me
            </a>
          </div>
        </div>

        <div className={`wrap ${styles.scene}`}>
          <motion.div className={styles.plane} style={{ rotateX: tiltX, rotateY: tiltY }}>
            <DashboardTiles phase={phase} />
          </motion.div>
        </div>

        <div className={`wrap ${styles.under}`}>
          <button
            type="button"
            className={styles.replay}
            onClick={() => setPhase(rescued ? "broken" : "rescued")}
          >
            {rescued ? "Break it again" : "Rescue it"}
          </button>
          <p className="note">A demo with sample data, not client work.</p>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
