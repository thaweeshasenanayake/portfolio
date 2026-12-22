"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";
import styles from "./Contact.module.css";

export function CopyEmail() {
  const [label, setLabel] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy it");
    }
    setTimeout(() => setLabel("Copy email"), 2500);
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
