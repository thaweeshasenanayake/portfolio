"use client";

import { motion, MotionConfig, useInView } from "motion/react";
import { useRef, useState } from "react";
import { DashboardTiles, type Phase } from "./DashboardTiles";
import styles from "./ReportRedesign.module.css";

export function ReportRedesign() {
  const scene = useRef<HTMLDivElement>(null);
  const seen = useInView(scene, { once: true, amount: 0.45 });
  const [chosen, setChosen] = useState<Phase | null>(null);
  const phase = chosen ?? (seen ? "rescued" : "broken");

  return (
    <section className={`section ${styles.section}`} id="demos">
      <div className="wrap">
        <div className={styles.head}>
          <h2>From raw report to clear dashboard</h2>
          <div>
            <p>
              The same numbers, before and after. Switch between them to see what structure and
              hierarchy change. The data is made up for this demo.
            </p>
            <div className={styles.switch} role="group" aria-label="Version shown">
              <button
                type="button"
                aria-pressed={phase === "broken"}
                onClick={() => setChosen("broken")}
              >
                Before
              </button>
              <button
                type="button"
                aria-pressed={phase === "rescued"}
                onClick={() => setChosen("rescued")}
              >
                After
              </button>
            </div>
          </div>
        </div>
        <MotionConfig reducedMotion="user">
          <motion.div ref={scene} initial="broken" animate={phase}>
            <DashboardTiles phase={phase} />
          </motion.div>
        </MotionConfig>
      </div>
    </section>
  );
}
