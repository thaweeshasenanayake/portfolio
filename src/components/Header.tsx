import { profile } from "@/lib/profile";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.bar}>
      <div className={`wrap ${styles.header}`}>
        <a className={styles.name} href="#top">
          <Logo />
          {profile.name}
        </a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#technologies">Technologies</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
