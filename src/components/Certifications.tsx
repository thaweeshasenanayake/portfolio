import { certifications } from "@/lib/profile";
import styles from "./Certifications.module.css";

export function Certifications() {
  return (
    <section className={`section ${styles.section}`} id="certifications">
      <div className="wrap">
        <h2>Certifications</h2>
        <ul className={styles.cards}>
          {certifications.map(({ title, issuer, sample, url }) => (
            <li key={title} className={sample ? styles.sample : undefined}>
              <span className={styles.seal}>{sample ? "Sample, not earned yet" : "Earned"}</span>
              <h3>{url ? <a href={url}>{title}</a> : title}</h3>
              <p>{issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
