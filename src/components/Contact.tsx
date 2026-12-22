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
            <h2>Contact</h2>
            <p className={styles.lead}>
              Write to me about a project, a role or a question. Messages from this form come
              straight to me.
            </p>
            <a className={styles.email} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className={styles.actions}>
              <CopyEmail />
              {profile.whatsapp && (
                <a className={styles.pill} href={`https://wa.me/${profile.whatsapp}`}>
                  Message on WhatsApp
                </a>
              )}
            </div>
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
          <span>
            {profile.name}, {profile.location}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
