"use client";

import { useState, type CSSProperties } from "react";
import styles from "./ComponentBench.module.css";

const settings = {
  density: { compact: 16, regular: 24, roomy: 36 },
  corners: { square: 0, soft: 12, round: 28 },
  tone: {
    calm: ["var(--tile-fill)", "var(--on-tile)"],
    accent: ["var(--accent)", "var(--on-accent)"],
    strong: ["var(--tile-3)", "var(--on-tile-3)"],
  },
} as const;

type Choices = {
  density: keyof typeof settings.density;
  corners: keyof typeof settings.corners;
  tone: keyof typeof settings.tone;
};

const labels: Record<keyof Choices, string> = {
  density: "Density",
  corners: "Corners",
  tone: "Tone",
};

export function ComponentBench() {
  const [choices, setChoices] = useState<Choices>({
    density: "regular",
    corners: "soft",
    tone: "calm",
  });

  const padding = settings.density[choices.density];
  const [background, text] = settings.tone[choices.tone];
  const cardStyle = {
    "--padding": `${padding}px`,
    "--radius": `${settings.corners[choices.corners]}px`,
    "--card": background,
    "--card-text": text,
  } as CSSProperties;

  const code = `<StatCard
  label="Invoices due"
  value={14}
  density="${choices.density}"
  corners="${choices.corners}"
  tone="${choices.tone}"
/>`;

  return (
    <section className={`section ${styles.section}`}>
      <div className="wrap">
        <div className={styles.head}>
          <h2>The design survives the build</h2>
          <p>
            Spacing, corners and colour stay as decisions in the code, not one-off numbers. Change a
            setting and see the component and its code move together.
          </p>
        </div>

        <div className={styles.bench}>
          <div className={styles.canvas}>
            <div className={styles.card} style={cardStyle}>
              <span className={styles.measure}>{padding} px padding</span>
              Invoices due
              <strong>14</strong>
              <span className={styles.action}>Review invoices</span>
            </div>
          </div>

          <div className={styles.controls}>
            {(Object.keys(labels) as (keyof Choices)[]).map((name) => (
              <fieldset key={name}>
                <legend>{labels[name]}</legend>
                <div>
                  {Object.keys(settings[name]).map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={name}
                        checked={choices[name] === option}
                        onChange={() => setChoices({ ...choices, [name]: option })}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <pre tabIndex={0} aria-label="Component code">
              {code}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
