import { profile } from "@/lib/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="wrap">
        <h2>Tell me what your dashboard should do</h2>
        <p className={styles.lead}>
          Send a short description of the project. I&apos;ll reply with how I would approach it.
        </p>
        <div className={styles.links}>
          <a className="button" href={profile.upwork}>
            Message me on Upwork
          </a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </div>
        <div className={`note ${styles.end}`}>
          <span>{profile.name}, Sri Lanka</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
