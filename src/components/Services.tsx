import { services } from "@/lib/profile";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section className="section" id="services">
      <div className={`wrap ${styles.layout}`}>
        <h2>What I can do for you</h2>
        <ul>
          {services.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
