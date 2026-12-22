import { profile } from "@/lib/profile";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="wrap">
        <div className={styles.layout}>
          <div>
            <h2>Tell me what you want to build</h2>
            <p className={styles.lead}>
              Send a short description. I&apos;ll reply with how I would approach it.
            </p>
            <a className={styles.email} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyEmail />
            <ul className={styles.links}>
              <li>
                <a href={profile.linkedin}>LinkedIn</a>
              </li>
              <li>
                <a href={profile.github}>GitHub</a>
              </li>
              <li>
                <a href={profile.upwork}>Upwork</a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
        <div className={`note ${styles.end}`}>
          <span>{profile.name}, Sri Lanka</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
