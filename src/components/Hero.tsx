"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { profile } from "@/lib/profile";
import { technologies, type Technology } from "@/lib/technologies";
import styles from "./Hero.module.css";

/** The logo's T, built from the technologies behind the work. The last tile clicks into place. */
const across: Technology[] = ["redux", "nextjs", "react", "typescript", "tailwind"];
const down: Technology[] = ["figma", "mui", "dotnet", "azure"];

const tiles = [
  ...down.map((id, index) => ({ id, column: 3, row: index + 2 })).reverse(),
  { id: across[2], column: 3, row: 1 },
  { id: across[1], column: 2, row: 1 },
  { id: across[0], column: 1, row: 1 },
  { id: across[3], column: 4, row: 1 },
  { id: across[4], column: 5, row: 1 },
];

export function Hero() {
  return (
    <section className={`wrap ${styles.hero}`}>
      <div>
        <h1>{profile.name}</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.summary}>
          I specialise in frontend architecture with React, Next.js and TypeScript, supported by
          full-stack experience in .NET, SQL Server and Azure. I started out in graphic design, and
          I still care about how a product looks and feels.
        </p>
        <div className={styles.actions}>
          <a className="button" href="#contact">
            Send me a message
          </a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </div>
      </div>

      <MotionConfig reducedMotion="user">
        <div className={styles.mark}>
          {tiles.map(({ id, column, row }, index) => {
            const last = index === tiles.length - 1;
            return (
              <motion.div
                key={id}
                className={styles.tile}
                style={{ gridColumn: column, gridRow: row }}
                initial={last ? { x: 16, y: -22, rotate: 14 } : { y: -26, opacity: 0 }}
                animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: last ? 260 : 170,
                  damping: last ? 13 : 18,
                  delay: last ? 1.5 : 0.1 + index * 0.1,
                }}
              >
                <Image
                  src={technologies[id].logo}
                  alt={technologies[id].name}
                  width={48}
                  height={48}
                  priority
                />
              </motion.div>
            );
          })}
          <p className={styles.years}>
            <strong>4+</strong>
            years building web applications
          </p>
          <p className={styles.now}>
            <strong>Now</strong>
            leading frontend development and architecture in my team
          </p>
        </div>
      </MotionConfig>
    </section>
  );
}
