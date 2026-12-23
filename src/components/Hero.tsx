import { highlights, profile } from "@/lib/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`wrap ${styles.hero}`}>
      <div className={styles.intro}>
        <p className={styles.role}>{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className={styles.summary}>
          I specialise in frontend architecture with React, Next.js and TypeScript, supported by
          full-stack experience in .NET, SQL Server and Azure. I started out in graphic design, and
          I still care about how a product looks and feels.
        </p>
        <div className={styles.actions}>
          <a className="button" href="#contact">
            Get in touch
          </a>
          <a href="#experience">View my experience</a>
        </div>
      </div>

      <dl className={styles.panel}>
        {highlights.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
