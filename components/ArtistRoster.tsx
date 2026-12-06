import Link from "next/link";
import { artists } from "@/lib/data";
import { ArrowRightIcon } from "./Icons";
import type { Theme } from "./ThemeProvider";
import styles from "./ArtistRoster.module.css";
import phosphor from "./themes/phosphor.module.css";

export default function ArtistRoster({ variant = "acid" }: { variant?: Theme }) {
  if (variant === "phosphor") {
    return (
      <ol className={phosphor.artistList}>
        {artists.map((artist, index) => (
          <li key={artist.slug}>
            <Link href={`/artists/${artist.slug}`} className={phosphor.artistRow}>
              <span className={phosphor.artistNum}>
                {String(index + 1).padStart(2, "0")} &gt;&gt;
              </span>
              <span className={phosphor.artistName}>{artist.name}</span>
              <span className={phosphor.leader} aria-hidden="true" />
              <span className={phosphor.artistMeta}>
                {artist.discipline} <span className={phosphor.artistPlace}>[{artist.residency}]</span>
              </span>
              <span className={phosphor.artistGo}>[DOSSIER]</span>
            </Link>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className={styles.list}>
      {artists.map((artist, index) => (
        <li key={artist.slug}>
          <Link href={`/artists/${artist.slug}`} className={styles.row}>
            <span className={styles.num}>{String(index + 1).padStart(2, "0")} //</span>
            <span className={styles.main}>
              <span className={styles.name}>{artist.name}</span>
              <span className={styles.discipline}>
                {artist.discipline} <span className={styles.place}>[{artist.residency}]</span>
              </span>
            </span>
            <span className={styles.side}>
              <span className={styles.signature}>
                <span className={`dot ${index % 2 === 0 ? styles.dotLime : styles.dotCyan}`} aria-hidden="true" />
                SIGNATURE: {artist.signature}
              </span>
              <span className={`chip ${styles.residency}`}>RESIDENCY: {artist.residency}</span>
              <span className={styles.arrow}>
                <ArrowRightIcon size={17} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
