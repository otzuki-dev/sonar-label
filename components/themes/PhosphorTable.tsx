"use client";

import Link from "next/link";
import { FORMAT_LABELS, formatPrice, releasePrice, type Release } from "@/lib/data";
import { usePlayer } from "@/components/PlayerProvider";
import styles from "./phosphor.module.css";

export default function PhosphorTable({
  items,
  caption,
}: {
  items: Release[];
  caption: string;
}) {
  const { playRelease } = usePlayer();

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">TITLE</th>
            <th scope="col" className={styles.colFormat}>
              FORMAT
            </th>
            <th scope="col" className={styles.colBpm}>
              BPM
            </th>
            <th scope="col">PRICE</th>
            <th scope="col">PLAY</th>
          </tr>
        </thead>
        <tbody>
          {items.map((release) => (
            <tr key={release.slug}>
              <td>
                <span className={styles.idCell}>
                  <img
                    className={styles.thumb}
                    src={release.artwork}
                    alt=""
                    aria-hidden="true"
                    width={26}
                    height={26}
                    loading="lazy"
                  />
                  <span className={styles.cat}>{release.cat}</span>
                </span>
              </td>
              <td className={styles.titleCell}>
                <Link href={`/catalogue/${release.slug}`} className={styles.titleLink}>
                  {release.title}
                </Link>
                <span className={styles.artistLine}>{release.artist}</span>
              </td>
              <td className={`${styles.fmt} ${styles.colFormat}`}>
                {release.formats.map((format) => FORMAT_LABELS[format]).join("/")}
              </td>
              <td className={`${styles.bpm} ${styles.colBpm}`}>{release.bpm}</td>
              <td className={styles.price}>{formatPrice(releasePrice(release))}</td>
              <td>
                <button
                  type="button"
                  className={styles.play}
                  onClick={() => playRelease(release)}
                  aria-label={`Play ${release.title} — simulated playback`}
                >
                  ▶ PLAY
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
