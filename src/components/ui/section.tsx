import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

const sectionVariants = cva("py-16 md:py-20 lg:py-27", {
  variants: {
    tone: {
      default: "bg-background",
      muted: "bg-muted",
    },
  },
  defaultVariants: { tone: "default" },
});

type SectionProps = ComponentProps<"section"> & VariantProps<typeof sectionVariants>;

export function Section({ className, tone, children, ...props }: SectionProps) {
  return (
    <section className={cn(sectionVariants({ tone }), className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-display text-[1.6875rem] md:text-4xl lg:text-[2.625rem]", className)}
      {...props}
    />
  );
}
