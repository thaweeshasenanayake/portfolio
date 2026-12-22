"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/profile";
import styles from "./Contact.module.css";

const topics = ["A new project", "Fixing an existing app", "A job opportunity", "Something else"];

/** Writes the message into the visitor's own email app, so nothing is stored here. */
export function ContactForm() {
  const [opened, setOpened] = useState(false);

  const compose = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `${form.get("topic")} from ${form.get("name")}`;
    const body = `${form.get("message")}\n\n${form.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className={styles.form} onSubmit={compose}>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        What is it about?
        <select name="topic">
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit" className="button">
        Open in my email app
      </button>
      <p className="note" role="status">
        {opened
          ? `Your email app should now have the message ready to send. If it didn't open, write to ${profile.email}.`
          : "You can check the message in your email app before you send it."}
      </p>
    </form>
  );
}
