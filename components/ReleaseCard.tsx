"use client";

import Link from "next/link";
import { useState } from "react";
import { FORMAT_LABELS, formatPrice, releasePrice, type Release } from "@/lib/data";
import { useCart } from "./CartProvider";
import { usePlayer } from "./PlayerProvider";
import { PlayIcon } from "./Icons";
import styles from "./ReleaseCard.module.css";

export default function ReleaseCard({ release, priority = false }: { release: Release; priority?: boolean }) {
  const { add } = useCart();
  const { playRelease } = usePlayer();
  const [added, setAdded] = useState(false);
  const primaryFormat = release.formats[0];

  function addToCart() {
    add(release.slug, primaryFormat);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className={styles.card}>
      <div className={styles.artWrap}>
        <Link href={`/catalogue/${release.slug}`} className={styles.artLink} aria-label={`View ${release.title} by ${release.artist}`}>
          <img
            src={release.artwork}
            alt={`Artwork for ${release.title} by ${release.artist}`}
            width={480}
            height={480}
            loading={priority ? "eager" : "lazy"}
            className={styles.art}
          />
        </Link>
        <span className={styles.hudTL} aria-hidden="true" />
        <span className={styles.hudBR} aria-hidden="true" />
        <span className={`${styles.badge} ${styles.badgeLime}`}>
          {release.cat} <span aria-hidden="true">//</span> {FORMAT_LABELS[primaryFormat]}
        </span>
        {release.featured && <span className={styles.featuredTag}>A/V PICK</span>}
        <button
          type="button"
          className={styles.playOverlay}
          onClick={() => playRelease(release)}
          aria-label={`Preview ${release.title} — simulated playback`}
        >
          <PlayIcon size={18} />
        </button>
        <span className={styles.scan} aria-hidden="true" />
      </div>

      <div className={styles.meta}>
        <span className={styles.genre}>{release.genre}</span>
        <span className={styles.metaRight}>
          <span>{release.runtime}</span>
          <span>{release.bpm} BPM</span>
        </span>
      </div>

      <h3 className={styles.title}>
        <Link href={`/catalogue/${release.slug}`}>{release.title}</Link>
      </h3>
      <p className={styles.artist}>ARTIST: {release.artist}</p>

      <div className={styles.footer}>
        <span className={styles.price}>{formatPrice(releasePrice(release))}</span>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.textAction}
            onClick={() => playRelease(release)}
            aria-label={`Preview ${release.title} — simulated playback`}
          >
            [ PREVIEW ]
          </button>
          <button type="button" className={styles.addAction} onClick={addToCart} aria-label={`Add ${release.title} to cart`}>
            {added ? "[ ADDED ]" : "[ ADD ]"}
          </button>
        </div>
      </div>
    </article>
  );
}
