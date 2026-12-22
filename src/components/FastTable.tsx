"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createOrders, type Order } from "@/lib/sampleData";
import styles from "./FastTable.module.css";

const ORDER_COUNT = 5000;
const ROW_HEIGHT = 44;
const ROWS_DRAWN = 18;
const ROWS_ABOVE = 4;

type Mode = "visible" | "every";

const orders = createOrders(ORDER_COUNT);

function Row({ order, top }: { order: Order; top?: number }) {
  return (
    <div
      className={styles.row}
      style={top === undefined ? undefined : { position: "absolute", top }}
    >
      <span>{order.customer}</span>
      <span>{order.city}</span>
      <span>{order.status}</span>
      <span>{order.amount}</span>
    </div>
  );
}

const formatTime = (time: number) => {
  if (time < 1) return "<1";
  return time < 10 ? time.toFixed(1) : Math.round(time).toString();
};

export function FastTable() {
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("visible");
  const [scrollTop, setScrollTop] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [run, setRun] = useState(0);

  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    return text ? orders.filter((order) => order.searchText.includes(text)) : orders;
  }, [query]);

  /** Applies a change, waits for React and layout, and records how long that took. */
  const measure = (change: () => void) => {
    const start = performance.now();
    flushSync(() => {
      change();
      setScrollTop(0);
    });
    list.current?.scrollTo(0, 0);
    list.current?.getBoundingClientRect();
    setTime(performance.now() - start);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => measure(() => setRun(1)));
    return () => cancelAnimationFrame(frame);
  }, []);

  const first = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - ROWS_ABOVE);

  return (
    <section className="section" id="demos">
      <div className={`wrap ${styles.layout}`}>
        <div>
          <h2>Slow tables can be fast</h2>
          <p className={styles.lead}>
            Search these 5,000 orders. The table draws only the rows you can see, so it answers
            while you type. Switch to “Every row” to feel the difference.
          </p>
          <p className={styles.time}>
            {time === null ? "–" : formatTime(time)}
            <small>ms</small>
          </p>
          <p className="note">to draw the table, measured just now on your device</p>
        </div>

        <div className={styles.panel}>
          <div className={styles.controls}>
            <input
              type="search"
              aria-label="Search orders"
              placeholder="Search customer, city or status"
              value={query}
              onChange={(event) => {
                const { value } = event.target;
                measure(() => setQuery(value));
              }}
            />
            <div className={styles.modes} role="group" aria-label="Rows to draw">
              {(["visible", "every"] as const).map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={mode === option}
                  onClick={() => measure(() => setMode(option))}
                >
                  {option === "visible" ? "Visible rows" : "Every row"}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={list}
            key={run}
            className={styles.list}
            tabIndex={0}
            role="region"
            aria-label="Orders"
            onScroll={(event) => {
              if (mode === "visible") setScrollTop(event.currentTarget.scrollTop);
            }}
          >
            {matches.length === 0 && (
              <p className={styles.empty}>No orders match. Try “Denver” or “overdue”.</p>
            )}
            {mode === "every" ? (
              matches.map((order) => <Row key={order.id} order={order} />)
            ) : (
              <div style={{ height: matches.length * ROW_HEIGHT }}>
                {matches.slice(first, first + ROWS_DRAWN).map((order, index) => (
                  <Row key={order.id} order={order} top={(first + index) * ROW_HEIGHT} />
                ))}
              </div>
            )}
          </div>

          <p className={styles.count}>
            {matches.length.toLocaleString("en-US")} of {ORDER_COUNT.toLocaleString("en-US")} sample
            orders
          </p>
        </div>
      </div>
    </section>
  );
}
