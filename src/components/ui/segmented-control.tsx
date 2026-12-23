"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { ToggleGroup } from "radix-ui";
import { cn } from "@/lib/utils";

const segmentedControlVariants = cva("flex overflow-hidden rounded-lg border-[1.5px]", {
  variants: {
    tone: {
      light:
        "border-foreground [--active-text:var(--color-background)] [--active:var(--color-foreground)]",
      dark: "border-white/55 [--active-text:var(--color-primary)] [--active:var(--color-white)]",
    },
  },
  defaultVariants: { tone: "light" },
});

type SegmentedControlProps<Value extends string> = VariantProps<typeof segmentedControlVariants> & {
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onValueChange: (value: Value) => void;
  className?: string;
};

/** A row of buttons where exactly one option is always selected. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  tone,
  className,
}: SegmentedControlProps<Value>) {
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        // Radix sends an empty value when the selected option is pressed again.
        if (next) onValueChange(next as Value);
      }}
      className={cn(segmentedControlVariants({ tone }), className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="min-h-11 flex-1 px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap focus-visible:-outline-offset-3 data-[state=on]:bg-(--active) data-[state=on]:text-(--active-text)"
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
