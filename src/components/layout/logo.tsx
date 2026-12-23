import { cn } from "@/lib/utils";

/** A T built from tiles. The last tile clicks into place when the surrounding link is hovered. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 44"
      aria-hidden="true"
      className={cn("h-[2.1875rem] w-9.5 overflow-visible", className)}
    >
      <path d="M2 5h29v37H18V18H2z" fill="currentColor" />
      <rect
        x="33"
        y="5"
        width="13"
        height="13"
        className="origin-center translate-x-px -translate-y-px rotate-11 fill-highlight transition [transform-box:fill-box] group-hover:translate-0 group-hover:rotate-0 motion-reduce:transition-none"
      />
    </svg>
  );
}
