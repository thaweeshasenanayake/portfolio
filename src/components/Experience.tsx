"use client";

import { motion, MotionConfig } from "motion/react";
import { roles, timelineMonths } from "@/lib/profile";
import styles from "./Experience.module.css";

const share = (months: number) => `${(months / timelineMonths) * 100}%`;

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <h2>Four years, from intern to senior</h2>
        <MotionConfig reducedMotion="user">
          <ol className={styles.roles}>
            {roles.map(({ title, dates, start, months }, index) => (
              <li key={title}>
                <div>
                  <b>{title}</b>
                  {dates}
                </div>
                <div className={styles.track}>
                  <motion.i
                    style={{ left: share(start), width: share(months) }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: (roles.length - 1 - index) * 0.18,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </MotionConfig>

        <div className={styles.facts}>
          <div>
            <h3>What I do now</h3>
            <p>
              I lead frontend development and architecture in my team, building web applications for
              the US market. That covers shared component libraries and a design system in Figma.
            </p>
          </div>
          <div>
            <h3>What I work with</h3>
            <p>
              React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS and Material UI. Behind the
              screen: REST APIs, ASP.NET Core, SQL Server and Azure.
            </p>
          </div>
          <div>
            <h3>What I studied</h3>
            <p>
              Bachelor&apos;s degree in Software Engineering, Open University of Sri Lanka, 2020 to
              2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
