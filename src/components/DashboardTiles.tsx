"use client";

import { animate, motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { formatMoney, plans, revenueRise, totalRevenue, weeklyRevenue } from "@/lib/sampleData";

import styles from "./DashboardTiles.module.css";

export type Phase = "broken" | "rescued";

/** How far a tile has drifted from its grid slot, relative to its own size. */
type Drift = { x: string; y: string; rotate: number; order: number };

const tile: Variants = {
  broken: ({ x, y, rotate, order }: Drift) => ({
    x,
    y,
    rotate,
    scale: 0.94,
    transition: { type: "spring", stiffness: 120, damping: 12, delay: order * 0.03 },
  }),
  rescued: ({ order }: Drift) => ({
    x: "0%",
    y: "0%",
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 130, damping: 16, delay: 0.1 + order * 0.13 },
  }),
};

const oldSkin: Variants = {
  broken: { opacity: 1, transition: { duration: 0.15 } },
  rescued: ({ order }: Drift) => ({
    opacity: 0,
    transition: { duration: 0.25, delay: 0.3 + order * 0.13 },
  }),
};

const landed = (order: number) => 0.5 + order * 0.13;

function Tile({
  area,
  title,
  drift,
  before,
  children,
}: {
  area: string;
  title: string;
  drift: Drift;
  before: ReactNode;
  children: ReactNode;
}) {
  return (
    <motion.div className={`${styles.tile} ${styles[area]}`} custom={drift} variants={tile}>
      <div className={styles.after}>{children}</div>
      <motion.div aria-hidden className={styles.before} custom={drift} variants={oldSkin}>
        <div className={styles.titleBar}>{title}</div>
        <div className={styles.oldBody}>{before}</div>
      </motion.div>
    </motion.div>
  );
}

function CountUp({
  value,
  format,
  phase,
  order,
}: {
  value: number;
  format: (value: number) => string;
  phase: Phase;
  order: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (phase !== "rescued" || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.1,
      delay: landed(order) - 0.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      },
    });
    return () => controls.stop();
  }, [phase, value, format, order, reduceMotion]);

  return (
    <strong ref={ref} className={styles.figure}>
      {format(value)}
    </strong>
  );
}

const wholeNumber = (value: number) => Math.round(value).toLocaleString("en-US");
const percent = (value: number) => `${value.toFixed(1)}%`;

const points = weeklyRevenue.map((value, week) => {
  const x = (week / (weeklyRevenue.length - 1)) * 100;
  const y = 94 - ((value - 32000) / 22000) * 88;
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
});
const line = `M${points.join("L")}`;

const pie = plans
  .map(({ share, oldColour }, index) => {
    const from = plans.slice(0, index).reduce((sum, plan) => sum + plan.share, 0);
    return `${oldColour} ${Math.round(from * 360)}deg ${Math.round((from + share) * 360)}deg`;
  })
  .join(", ");

export function DashboardTiles({ phase }: { phase: Phase }) {
  return (
    <div className={styles.grid}>
      <Tile
        area="revenue"
        title="rev_total"
        drift={{ x: "-7%", y: "34%", rotate: -8, order: 0 }}
        before={<p className={styles.raw}>{totalRevenue}.0000</p>}
      >
        <span>Revenue, 12 weeks</span>
        <CountUp value={totalRevenue} format={formatMoney} phase={phase} order={0} />
      </Tile>

      <Tile
        area="orders"
        title="Orders (2)"
        drift={{ x: "9%", y: "-16%", rotate: 6, order: 1 }}
        before={<p className={styles.raw}>#REF!</p>}
      >
        <span>Orders</span>
        <CountUp value={1284} format={wholeNumber} phase={phase} order={1} />
      </Tile>

      <Tile
        area="refunds"
        title="Not responding"
        drift={{ x: "3%", y: "42%", rotate: -5, order: 2 }}
        before={<p className={styles.raw}>Loading...</p>}
      >
        <span>Refund rate</span>
        <CountUp value={1.8} format={percent} phase={phase} order={2} />
      </Tile>

      <Tile
        area="chart"
        title="Revenue_Report_FINAL_v2"
        drift={{ x: "4%", y: "13%", rotate: 4, order: 3 }}
        before={
          <table>
            <tbody>
              <tr>
                <th>WK_ID</th>
                <th>REV_AMT</th>
                <th>STS</th>
                <th>UPD_BY</th>
              </tr>
              {weeklyRevenue.map((value, week) => (
                <tr key={week}>
                  <td>{1036 + week}</td>
                  <td>{value}.0000</td>
                  <td>{week === 2 ? "NULL" : "OK"}</td>
                  <td>admin</td>
                </tr>
              ))}
            </tbody>
          </table>
        }
      >
        <h3 className={styles.finding}>Weekly revenue is up {revenueRise}% since September</h3>
        <div className={styles.plot}>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label={`Weekly revenue rising from ${formatMoney(weeklyRevenue[0])} to ${formatMoney(weeklyRevenue[11])}`}
          >
            <motion.path
              d={`${line}L100 100L0 100Z`}
              fill="var(--tile-fill)"
              variants={{
                broken: { opacity: 0 },
                rescued: { opacity: 1, transition: { duration: 0.6, delay: landed(3) + 0.6 } },
              }}
            />
            <motion.path
              d={line}
              fill="none"
              stroke="var(--tile-mark)"
              strokeWidth="4"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              variants={{
                broken: { clipPath: "inset(-10% 100% -10% 0%)" },
                rescued: {
                  clipPath: "inset(-10% 0% -10% 0%)",
                  transition: { duration: 1.2, delay: landed(3), ease: [0.6, 0, 0.2, 1] },
                },
              }}
            />
          </svg>
        </div>
        <p className={styles.axis}>
          <span>Sep 7, {formatMoney(weeklyRevenue[0])}</span>
          <span>Nov 23, {formatMoney(weeklyRevenue[11])}</span>
        </p>
      </Tile>

      <Tile
        area="plans"
        title="Chart1"
        drift={{ x: "-9%", y: "-9%", rotate: -7, order: 4 }}
        before={
          <>
            <div className={styles.pie} style={{ background: `conic-gradient(${pie})` }} />
            <ul className={styles.key}>
              {plans.map(({ name, oldColour }) => (
                <li key={name}>
                  <i style={{ background: oldColour }} />
                  {name}
                </li>
              ))}
            </ul>
          </>
        }
      >
        <h3>Revenue by plan</h3>
        <ul className={styles.bars}>
          {plans.map(({ name, share }, index) => (
            <li key={name}>
              <p>
                <b>{name}</b>
                {formatMoney(totalRevenue * share)}
              </p>
              <motion.i
                style={{ width: `${(share / plans[0].share) * 100}%` }}
                variants={{
                  broken: { scaleX: 0 },
                  rescued: {
                    scaleX: 1,
                    transition: {
                      duration: 0.8,
                      delay: landed(4) + index * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              />
            </li>
          ))}
        </ul>
      </Tile>
    </div>
  );
}
