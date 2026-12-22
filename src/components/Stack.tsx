import { alsoUsed, stack } from "@/lib/profile";
import styles from "./Stack.module.css";

export function Stack() {
  return (
    <section className={`section ${styles.section}`} id="technologies">
      <div className="wrap">
        <div className={styles.head}>
          <h2>One click, through my whole stack</h2>
          <p>
            Follow a single Save button from the screen to the database. These are the technologies
            I use at each stop.
          </p>
        </div>

        <ol className={styles.path}>
          {stack.map(({ step, layer, tools, text }, index) => (
            <li key={layer} style={{ animationDelay: `${index * 1.2}s` }}>
              <p className={styles.step}>{step}</p>
              <h3>{layer}</h3>
              <div>
                <p className={styles.tools}>{tools.join(", ")}</p>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.more}>
          <h3>Also in my toolbox</h3>
          <ul>
            {alsoUsed.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
