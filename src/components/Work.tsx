import { TaxIllustration } from "./TaxIllustration";
import styles from "./Work.module.css";

export function Work() {
  return (
    <section className={`section ${styles.section}`} id="work">
      <div className={`wrap ${styles.layout}`}>
        <TaxIllustration />
        <div>
          <h2>My Tax Advisor</h2>
          <p className={styles.status}>In progress</p>
          <p>
            A personal project for people in Sri Lanka who earn in US dollars. It works out their
            income tax and lays the numbers out on a simple dashboard.
          </p>
          <ul>
            <li>Product design and development</li>
            <li>Built with Next.js</li>
            <li>Covers more than one tax year</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
