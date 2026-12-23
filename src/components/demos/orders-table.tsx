"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Section, SectionTitle } from "@/components/ui/section";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { createOrders, type Order } from "@/content/demo-data";
import { cn } from "@/lib/utils";

const ORDER_COUNT = 5000;
const ROW_HEIGHT = 44;
const VIEWPORT_HEIGHT = 392;

const modes = [
  { value: "visible", label: "Visible rows" },
  { value: "every", label: "Every row" },
] as const;

type Mode = (typeof modes)[number]["value"];

const orders = createOrders(ORDER_COUNT);

function formatDuration(milliseconds: number) {
  if (milliseconds < 1) return "<1";
  return milliseconds < 10 ? milliseconds.toFixed(1) : Math.round(milliseconds).toString();
}

function OrderRow({ order, offset }: { order: Order; offset?: number }) {
  const floating = offset !== undefined;
  return (
    <li
      className={cn(
        "grid h-11 w-full grid-cols-[1.5fr_1fr_0.9fr] items-center gap-3 border-b border-border px-4 tabular-nums *:truncate sm:grid-cols-[1.5fr_1fr_0.8fr_0.8fr]",
        floating && "absolute top-0 left-0",
      )}
      style={floating ? { transform: `translateY(${offset}px)` } : undefined}
    >
      <span className="font-semibold">{order.customer}</span>
      <span>{order.city}</span>
      <span className="max-sm:hidden">{order.status}</span>
      <span className="text-right">{order.amount}</span>
    </li>
  );
}

export function OrdersTable() {
  const viewport = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("visible");
  const [run, setRun] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);

  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    return text ? orders.filter((order) => order.searchText.includes(text)) : orders;
  }, [query]);

  // The virtualizer stays inside this component, so skipping React Compiler here is safe.
  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: matches.length,
    getScrollElement: () => viewport.current,
    estimateSize: () => ROW_HEIGHT,
    initialRect: { width: 0, height: VIEWPORT_HEIGHT },
    overscan: 4,
  });

  /** Applies a change, waits for React and layout to finish, and records how long that took. */
  const measure = (change: () => void) => {
    const start = performance.now();
    flushSync(change);
    viewport.current?.scrollTo(0, 0);
    viewport.current?.getBoundingClientRect();
    setDuration(performance.now() - start);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => measure(() => setRun(1)));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Section>
      <div className="grid gap-x-20 gap-y-9 lg:grid-cols-[1fr_1.45fr]">
        <div>
          <SectionTitle>Large tables that stay fast</SectionTitle>
          <p className="mt-5 max-w-[46ch]">
            Search these 5,000 orders. The table draws only the rows you can see, so it answers
            while you type. Switch to “Every row” to feel the difference.
          </p>
          <p
            data-testid="duration"
            className="mt-7 text-display text-[3.25rem] whitespace-nowrap text-accent lg:text-8xl"
          >
            {duration === null ? "–" : formatDuration(duration)}
            <small className="ml-[0.15em] text-[0.38em]">ms</small>
          </p>
          <p className="mt-1 text-sm">to draw the table, measured just now on your device</p>
        </div>

        <div className="overflow-hidden rounded-panel border-2 border-border-strong">
          <div className="flex flex-wrap gap-3 border-b-2 border-border-strong p-3.5">
            <input
              type="search"
              aria-label="Search orders"
              placeholder="Search customer, city or status"
              value={query}
              onChange={(event) => {
                const { value } = event.target;
                measure(() => setQuery(value));
              }}
              className="h-12 flex-[1_1_12.5rem] rounded-lg border-[1.5px] border-input px-3.5 text-base placeholder:text-foreground/75"
            />
            <SegmentedControl
              label="Rows to draw"
              options={modes}
              value={mode}
              onValueChange={(value) => measure(() => setMode(value))}
              className="max-sm:w-full"
            />
          </div>

          <div
            ref={viewport}
            tabIndex={0}
            role="region"
            aria-label="Orders"
            className="h-98 overflow-y-auto text-[0.9375rem] focus-visible:-outline-offset-3"
          >
            {matches.length === 0 && (
              <p className="px-4 py-9">No orders match. Try “Denver” or “overdue”.</p>
            )}
            {mode === "every" ? (
              <ul key={run}>
                {matches.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </ul>
            ) : (
              <ul key={run} className="relative" style={{ height: virtualizer.getTotalSize() }}>
                {virtualizer.getVirtualItems().map(({ index, start }) => (
                  <OrderRow key={matches[index].id} order={matches[index]} offset={start} />
                ))}
              </ul>
            )}
          </div>

          <p role="status" className="border-t-2 border-border-strong px-4 py-2.5 text-sm">
            {matches.length.toLocaleString("en-US")} of {ORDER_COUNT.toLocaleString("en-US")} sample
            orders
          </p>
        </div>
      </div>
    </Section>
  );
}
