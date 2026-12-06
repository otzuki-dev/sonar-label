import type { ReactNode } from "react";
import styles from "./PageIntro.module.css";

export default function PageIntro({
  kicker,
  title,
  lede,
  meta,
}: {
  kicker: string;
  title: ReactNode;
  lede?: string;
  meta?: ReactNode;
}) {
  return (
    <section className={styles.head}>
      <div className={`${styles.grid} gridDots`} aria-hidden="true" />
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.text}>
          <p className="eyebrow">{kicker}</p>
          <h1 className={`display ${styles.title}`}>{title}</h1>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
        {meta && <div className={styles.meta}>{meta}</div>}
      </div>
    </section>
  );
}
