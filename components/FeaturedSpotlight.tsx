"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { releases, formatPrice } from "@/lib/data";
import { useCart } from "./CartProvider";
import { usePlayer } from "./PlayerProvider";
import { ArrowRightIcon, PlayIcon } from "./Icons";
import styles from "./FeaturedSpotlight.module.css";

const featured = releases.find((release) => release.featured);

export default function FeaturedSpotlight() {
  const router = useRouter();
  const { add } = useCart();
  const { playRelease } = usePlayer();
  const [selected, setSelected] = useState(0);
  const [added, setAdded] = useState(false);

  if (!featured) return null;

  const track = featured.tracks[selected];
  const price = featured.prices.digital;

  function addToCart() {
    if (!featured) return;
    add(featured.slug, "digital");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  function buyNow() {
    if (!featured) return;
    add(featured.slug, "digital");
    router.push("/cart");
  }

  return (
    <section className="section section--panel" id="spotlight" aria-labelledby="spotlight-title">
      <div className="wrap">
        <div className="sectionHead">
          <div>
            <p className={`eyebrow ${styles.kicker}`}>
              [SNR-089 // HEAVY ROTATION] <span aria-hidden="true">·</span>{" "}
              <span className={styles.kickerMuted}>MONTHLY CURATED A/V RELEASE</span>
            </p>
            <h2 id="spotlight-title" className="h2">
              FEATURED SPOTLIGHT // <span>A/V DISPATCH</span>
            </h2>
          </div>
          <div className={styles.metaLine}>
            <span>CAT: {featured.cat}</span>
            <span className={styles.metaSep} aria-hidden="true" />
            <span>MASTERING: {featured.masteredAt}</span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.artCol}>
            <div className={styles.artFrame}>
              <img
                src={featured.artwork}
                alt="Cover artwork for Cybernetic Hydraulics: luminous acid-green geometric laser lines over a weathered concrete wall, with frequency rings"
                width={640}
                height={640}
                className={styles.art}
              />
              <span className={styles.scan} aria-hidden="true" />
              <span className={styles.frameCornerTL} aria-hidden="true" />
              <span className={styles.frameCornerBR} aria-hidden="true" />

              <span className={styles.liveBadge}>
                <span className="dot dot--live" aria-hidden="true" /> LIVE PLAYBACK READY
              </span>

              <div className={styles.artBottom}>
                <div className={styles.artCaption}>
                  <span className={styles.artTitle}>{featured.title}</span>
                  <span className={styles.artArtist}>{featured.artist} // DECONSTRUCTED CLUB</span>
                  <span className={styles.artTrack}>
                    SELECTED: {String(track.n).padStart(2, "0")} {track.title.toUpperCase()} // {track.bpm} BPM
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.playBtn}
                  onClick={() => playRelease(featured, track.n)}
                  aria-label={`Play ${track.title} (simulated preview)`}
                >
                  <PlayIcon size={20} />
                </button>
              </div>
            </div>
            <div className={styles.artFoot}>
              <span>ARTWORK: STUDIO NULL</span>
              <span className={styles.artFootRight}>SCANLINE / 12% GRAIN</span>
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.infoTop}>
              <div className={styles.tags}>
                <span className="chip chip--cyan">{track.bpm} BPM</span>
                <span className="chip">4 TRACKS EP</span>
                <span className="chip">LIMITED 500 COPIES</span>
                <span className={`chip ${styles.catChip}`}>{featured.cat}</span>
              </div>
              <h3 className={styles.title}>
                {featured.title} <span>— {featured.artist}</span>
              </h3>
              <p className={styles.description}>{featured.description}</p>
            </div>

            <div className={styles.trackSection}>
              <div className={styles.trackHead}>
                <span>TRACKLIST // SELECT TO PREVIEW</span>
                <span className={styles.readout}>
                  {String(track.n).padStart(2, "0")} / 04 · {track.bpm} BPM · {track.key} · {track.duration}
                </span>
              </div>
              <ol className={styles.tracklist}>
                {featured.tracks.map((item, index) => {
                  const active = index === selected;
                  return (
                    <li key={item.n}>
                      <button
                        type="button"
                        className={`${styles.trackRow} ${active ? styles.trackRowActive : ""}`}
                        onClick={() => {
                          setSelected(index);
                          playRelease(featured, item.n);
                        }}
                        aria-pressed={active}
                        aria-label={`Preview track ${item.n}, ${item.title}, ${item.bpm} BPM, ${item.duration}`}
                      >
                        <span className={styles.trackNum}>{String(item.n).padStart(2, "0")}</span>
                        <span className={styles.trackName}>
                          <span className={styles.trackTitle}>{item.title}</span>
                          {active && <span className={styles.streaming}>STREAMING</span>}
                        </span>
                        <span className={styles.trackBpm}>{item.bpm} BPM</span>
                        <span className={styles.trackTime}>{item.duration}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className={styles.buyRow}>
              <button type="button" className="btn btn--lime" onClick={addToCart}>
                {added ? "ADDED [✓]" : `ADD TO CART — ${formatPrice(price)}`}
              </button>
              <button type="button" className="btn btn--ghost" onClick={buyNow}>
                BUY THE FULL RELEASE — {formatPrice(price)} <ArrowRightIcon size={14} />
              </button>
              <Link href={`/catalogue/${featured.slug}`} className={`textBtn ${styles.details}`}>
                [ FULL DOSSIER ]
              </Link>
            </div>
            <p className={styles.note}>
              DIGITAL FLAC + 24-BIT WAV // INSTANT ACCESS IN DEMO CART // VINYL €28.00 / CASSETTE €22.00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
