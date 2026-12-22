import styles from "./Logo.module.css";

/** A T built from tiles. The last tile is about to click into place. */
export function Logo() {
  return (
    <svg className={styles.logo} viewBox="0 0 48 44" aria-hidden="true">
      <path d="M2 5h29v37H18V18H2z" fill="currentColor" />
      <rect className={styles.tile} x="33" y="5" width="13" height="13" />
    </svg>
  );
}
