"use client";

import { motion } from "motion/react";
import { formatMoney, plans, revenueRise, totalRevenue, weeklyRevenue } from "@/content/demo-data";
import { CountUp } from "./count-up";
import { landingDelay, ReportTile, type ReportVersion } from "./report-tile";
import { RevenueChart } from "./revenue-chart";

const formatCount = (value: number) => Math.round(value).toLocaleString("en-US");
const formatPercent = (value: number) => `${value.toFixed(1)}%`;

const figures = [
  {
    label: "Revenue, 12 weeks",
    value: totalRevenue,
    format: formatMoney,
    windowTitle: "rev_total",
    rawValue: `${totalRevenue}.0000`,
    drift: { x: "-7%", y: "34%", rotate: -8, order: 0 },
    className: "col-span-7 md:col-span-4",
    contentClassName: "",
  },
  {
    label: "Orders",
    value: 1284,
    format: formatCount,
    windowTitle: "Orders (2)",
    rawValue: "#REF!",
    drift: { x: "9%", y: "-16%", rotate: 6, order: 1 },
    className: "col-span-5 md:col-span-4",
    contentClassName: "bg-primary text-primary-foreground",
  },
  {
    label: "Refund rate",
    value: 1.8,
    format: formatPercent,
    windowTitle: "Not responding",
    rawValue: "Loading...",
    drift: { x: "3%", y: "42%", rotate: -5, order: 2 },
    className: "hidden md:col-span-4 md:block",
    contentClassName: "bg-secondary text-secondary-foreground",
  },
];

const chartDrift = { x: "4%", y: "13%", rotate: 4, order: 3 };
const plansDrift = { x: "-9%", y: "-9%", rotate: -7, order: 4 };

export function ReportTiles({ version }: { version: ReportVersion }) {
  return (
    <div className="grid grid-cols-12 gap-2.5 lg:gap-4.5">
      {figures.map(({ label, value, format, windowTitle, rawValue, drift, ...classNames }) => (
        <ReportTile
          key={label}
          windowTitle={windowTitle}
          drift={drift}
          before={
            <p className="truncate font-[Courier_New,monospace] text-sm text-[#b00000] lg:text-[1.375rem]">
              {rawValue}
            </p>
          }
          {...classNames}
        >
          <span className="text-[0.9375rem]">{label}</span>
          <CountUp
            value={value}
            format={format}
            active={version === "after"}
            delay={landingDelay(drift.order) - 0.2}
          />
        </ReportTile>
      ))}

      <ReportTile
        windowTitle="Revenue_Report_FINAL_v2"
        drift={chartDrift}
        className="col-span-full md:col-span-7"
        before={<RawRevenueTable />}
      >
        <h3 className="text-[1.1875rem]/tight font-bold tracking-tight lg:text-[1.6875rem]/tight">
          Weekly revenue is up {revenueRise}% since September
        </h3>
        <RevenueChart delay={landingDelay(chartDrift.order)} />
        <p className="mt-2 flex justify-between gap-2.5 text-sm">
          <span>Sep 7, {formatMoney(weeklyRevenue[0])}</span>
          <span>Nov 23, {formatMoney(weeklyRevenue[11])}</span>
        </p>
      </ReportTile>

      <ReportTile
        windowTitle="Chart1"
        drift={plansDrift}
        className="col-span-full md:col-span-5"
        before={<RawPlanChart />}
      >
        <h3 className="text-[1.1875rem]/tight font-bold tracking-tight lg:text-[1.6875rem]/tight">
          Revenue by plan
        </h3>
        <ul className="mt-4 grid flex-1 content-around gap-3">
          {plans.map(({ name, share }, index) => (
            <li key={name} className="group">
              <p className="flex justify-between text-[0.9375rem] tabular-nums">
                <b>{name}</b>
                {formatMoney(totalRevenue * share)}
              </p>
              <motion.div
                className="mt-1 h-4 origin-left rounded-sm bg-chart-soft group-first:bg-chart-line"
                style={{ width: `${(share / plans[0].share) * 100}%` }}
                variants={{
                  before: { scaleX: 0 },
                  after: {
                    scaleX: 1,
                    transition: {
                      duration: 0.8,
                      delay: landingDelay(plansDrift.order) + index * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              />
            </li>
          ))}
        </ul>
      </ReportTile>
    </div>
  );
}

function RawRevenueTable() {
  return (
    <table className="w-full border-collapse text-left [&_td]:border [&_td]:border-[#999] [&_td]:px-1.5 [&_td]:py-0.5 [&_th]:border [&_th]:border-[#999] [&_th]:bg-[#c3cbd6] [&_th]:px-1.5 [&_th]:py-0.5">
      <thead>
        <tr>
          <th>WK_ID</th>
          <th>REV_AMT</th>
          <th>STS</th>
          <th>UPD_BY</th>
        </tr>
      </thead>
      <tbody>
        {weeklyRevenue.map((value, week) => (
          <tr key={week} className="nth-3:bg-[#ff9]">
            <td>{1036 + week}</td>
            <td>{value}.0000</td>
            <td>{week === 2 ? "NULL" : "OK"}</td>
            <td>admin</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const pieSlices = plans
  .map(({ share, oldColour }, index) => {
    const start = plans.slice(0, index).reduce((sum, plan) => sum + plan.share, 0);
    return `${oldColour} ${Math.round(start * 360)}deg ${Math.round((start + share) * 360)}deg`;
  })
  .join(", ");

function RawPlanChart() {
  return (
    <>
      <div
        className="mx-auto mt-2.5 mb-5.5 aspect-[1.6] w-[62%] max-w-47.5 rounded-[50%] shadow-[0_12px_0_#777]"
        style={{ background: `conic-gradient(${pieSlices})` }}
      />
      <ul className="grid grid-cols-2 gap-0.5">
        {plans.map(({ name, oldColour }) => (
          <li key={name} className="flex items-center gap-1.5">
            <span className="size-2.5" style={{ background: oldColour }} />
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
