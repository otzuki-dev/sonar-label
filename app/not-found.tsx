import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.page}>
      <div className={`${styles.grid} gridDots`} aria-hidden="true" />
      <div className={`wrap ${styles.inner}`}>
        <p className="eyebrow">[ ERROR // TRANSMISSION LOST ]</p>
        <h1 className={`display ${styles.code}`}>404</h1>
        <h2 className={styles.title}>SIGNAL LOST</h2>
        <p className={styles.copy}>
          No dossier exists at this coordinate. The archive may have moved the dispatch, or the frequency was
          typed with a margin of error. Return to the matrix.
        </p>
        <div className={styles.actions}>
          <Link href="/catalogue" className="btn btn--lime">
            [ OPEN CATALOGUE ]
          </Link>
          <Link href="/" className="btn btn--ghost">
            [ RETURN TO BASE ]
          </Link>
        </div>
        <p className={styles.meta}>ERR CODE: SNR-404 // NODE: BER-01 // STATUS: SILENT</p>
      </div>
    </section>
  );
}
