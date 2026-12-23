"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { useState } from "react";
import { Section, SectionTitle } from "@/components/ui/section";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/lib/utils";

const statCard = cva(
  "relative w-full max-w-80 p-(--card-padding) transition-[padding,border-radius,background-color] duration-250 motion-reduce:transition-none",
  {
    variants: {
      density: {
        compact: "[--card-padding:1rem]",
        regular: "[--card-padding:1.5rem]",
        roomy: "[--card-padding:2.25rem]",
      },
      corners: {
        square: "rounded-none",
        soft: "rounded-xl",
        round: "rounded-[1.75rem]",
      },
      tone: {
        calm: "bg-chart-fill text-foreground [--action-text:var(--color-white)] [--action:var(--color-foreground)]",
        accent:
          "bg-primary text-white [--action-text:var(--color-primary)] [--action:var(--color-white)]",
        strong:
          "bg-chart-soft text-foreground [--action-text:var(--color-white)] [--action:var(--color-foreground)]",
      },
    },
  },
);

type StatCardVariants = Required<{
  [Name in keyof VariantProps<typeof statCard>]: NonNullable<VariantProps<typeof statCard>[Name]>;
}>;

const paddings: Record<StatCardVariants["density"], number> = {
  compact: 16,
  regular: 24,
  roomy: 36,
};

const densities = [
  { value: "compact", label: "Compact" },
  { value: "regular", label: "Regular" },
  { value: "roomy", label: "Roomy" },
] as const;

const corners = [
  { value: "square", label: "Square" },
  { value: "soft", label: "Soft" },
  { value: "round", label: "Round" },
] as const;

const tones = [
  { value: "calm", label: "Calm" },
  { value: "accent", label: "Accent" },
  { value: "strong", label: "Strong" },
] as const;

const actionCorners: Record<StatCardVariants["corners"], string> = {
  square: "rounded-none",
  soft: "rounded-lg",
  round: "rounded-2xl",
};

export function ComponentPlayground() {
  const [variants, setVariants] = useState<StatCardVariants>({
    density: "regular",
    corners: "soft",
    tone: "calm",
  });

  const update = (change: Partial<StatCardVariants>) => setVariants({ ...variants, ...change });

  const code = `<StatCard
  label="Invoices due"
  value={14}
  density="${variants.density}"
  corners="${variants.corners}"
  tone="${variants.tone}"
/>`;

  return (
    <Section tone="muted">
      <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
        <SectionTitle>Design systems in code</SectionTitle>
        <p>
          Spacing, corners and colour stay as decisions in the code, not one-off numbers. Change a
          setting and see the component and its code move together.
        </p>
      </div>

      <div className="mt-8 grid overflow-hidden rounded-panel md:grid-cols-[1.1fr_1fr] lg:mt-12">
        <div className="grid min-h-85 place-items-center bg-background bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1.2px)] bg-size-[1.25rem_1.25rem] px-6 py-14">
          <div className={statCard(variants)}>
            <span className="absolute -top-8.5 left-1/2 -translate-x-1/2 rounded-sm bg-primary px-2 text-sm/6 whitespace-nowrap text-white">
              {paddings[variants.density]} px padding
            </span>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-(--card-padding) border-[1.5px] border-dashed border-current opacity-55"
            />
            Invoices due
            <strong className="mt-1 mb-3.5 block text-[2.75rem]/tight tracking-tighter">14</strong>
            <span
              className={cn(
                "grid min-h-11.5 place-items-center bg-(--action) font-bold text-(--action-text)",
                actionCorners[variants.corners],
              )}
            >
              Review invoices
            </span>
          </div>
        </div>

        <div className="grid content-center gap-5 bg-primary p-5 text-white lg:p-9">
          <Setting label="Density">
            <SegmentedControl
              tone="dark"
              label="Density"
              options={densities}
              value={variants.density}
              onValueChange={(density) => update({ density })}
            />
          </Setting>
          <Setting label="Corners">
            <SegmentedControl
              tone="dark"
              label="Corners"
              options={corners}
              value={variants.corners}
              onValueChange={(value) => update({ corners: value })}
            />
          </Setting>
          <Setting label="Tone">
            <SegmentedControl
              tone="dark"
              label="Tone"
              options={tones}
              value={variants.tone}
              onValueChange={(tone) => update({ tone })}
            />
          </Setting>
          <pre
            tabIndex={0}
            aria-label="Component code"
            className="overflow-x-auto rounded-lg bg-white/10 p-4 font-mono text-sm/relaxed"
          >
            {code}
          </pre>
        </div>
      </div>
    </Section>
  );
}

function Setting({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p aria-hidden className="mb-1.5 text-[0.9375rem] font-semibold">
        {label}
      </p>
      {children}
    </div>
  );
}
