"use client";

import { useState } from "react";
import { palette, palettes, type Palette } from "@/lib/brand";
import styles from "./PaletteSwitcher.module.css";

/** Compares brand palettes during development. It is not part of the production site. */
export function PaletteSwitcher() {
  const [current, setCurrent] = useState<Palette>(palette);

  return (
    <div className={styles.bar} role="group" aria-label="Preview a palette">
      {palettes.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={current === option}
          onClick={() => {
            document.documentElement.dataset.palette = option;
            setCurrent(option);
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
