import Image from "next/image";
import { technologies, technologyGroups } from "@/lib/technologies";
import styles from "./Technologies.module.css";

export function Technologies() {
  return (
    <section className={`section ${styles.section}`} id="technologies">
      <div className="wrap">
        <h2>Technologies</h2>
        {technologyGroups.map(({ title, text, items }) => (
          <div key={title} className={styles.group}>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <Image src={technologies[item].logo} alt="" width={44} height={44} />
                  {technologies[item].name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
