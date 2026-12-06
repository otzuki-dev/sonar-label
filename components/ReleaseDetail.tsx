"use client";

import Link from "next/link";
import { useState } from "react";
import { FORMAT_LABELS, formatPrice, type Format, type Release } from "@/lib/data";
import { useCart } from "./CartProvider";
import { usePlayer } from "./PlayerProvider";
import { CheckIcon, PauseIcon, PlayIcon } from "./Icons";
import styles from "./ReleaseDetail.module.css";

export default function ReleaseDetail({ release }: { release: Release }) {
  const { add } = useCart();
  const { playRelease, current, playing, toggle } = usePlayer();
  const [format, setFormat] = useState<Format>(release.formats[0]);
  const [added, setAdded] = useState(false);

  const price = release.prices[format];
  const isThisPlaying =
    playing && current?.releaseSlug === release.slug ? current.n : null;

  function buy() {
    add(release.slug, format);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  }

  return (
    <div className={styles.detail}>
      <div className={styles.hero}>
        <div className={styles.artCol}>
          <div className={styles.artFrame}>
            <img
              src={release.artwork}
              alt={`Artwork for ${release.title} by ${release.artist}`}
              width={720}
              height={720}
              className={styles.art}
              loading="eager"
            />
            <span className={styles.scan} aria-hidden="true" />
            <span className={styles.tagTop}>
              {release.cat} <span aria-hidden="true">//</span> {FORMAT_LABELS[format]}
            </span>
            <span className={styles.tagBottom}>24-BIT MASTER // {release.bpm} BPM</span>
            <span className={styles.cornerTL} aria-hidden="true" />
            <span className={styles.cornerBR} aria-hidden="true" />
          </div>
          <div className={styles.artMeta}>
            <span>ARTWORK: {release.credits.find((credit) => credit.role === "ARTWORK")?.name ?? "SONAR STUDIO"}</span>
            <span>{release.released}</span>
          </div>
          <div className={styles.stickerRow}>
            <span className="chip chip--lime">LIMITED PRESSING</span>
            <span className="chip chip--cyan">{release.runtime} RUNTIME</span>
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.crumbRow}>
            <Link href="/catalogue" className={styles.back}>
              ← CATALOGUE
            </Link>
            <span className={styles.crumbDivider} aria-hidden="true">
              /
            </span>
            <span>{release.cat}</span>
            <span className={styles.crumbDivider} aria-hidden="true">
              /
            </span>
            <span className={styles.crumbMuted}>{release.genre}</span>
          </div>

          <p className="eyebrow">[ RELEASE DOSSIER // {release.cat} ]</p>
          <h1 className={styles.title}>{release.title}</h1>
          <p className={styles.artist}>
            {release.artist} <span aria-hidden="true">/</span> {release.genre}
          </p>

          <p className={styles.description}>{release.description}</p>

          <dl className={styles.specs}>
            <div>
              <dt>CAT NUMBER</dt>
              <dd>{release.cat}</dd>
            </div>
            <div>
              <dt>FORMAT</dt>
              <dd>{FORMAT_LABELS[format]}</dd>
            </div>
            <div>
              <dt>BPM</dt>
              <dd className={styles.cyan}>{release.bpm}.00</dd>
            </div>
            <div>
              <dt>KEY</dt>
              <dd>{release.key}</dd>
            </div>
            <div>
              <dt>MASTERED AT</dt>
              <dd className={styles.small}>{release.masteredAt}</dd>
            </div>
            <div>
              <dt>RUNTIME</dt>
              <dd>{release.runtime}</dd>
            </div>
          </dl>

          <div className={styles.buyBox}>
            <span className={styles.buyLabel}>SELECT FORMAT</span>
            <div className={styles.formats} role="group" aria-label="Select purchase format">
              {release.formats.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={styles.formatBtn}
                  onClick={() => setFormat(item)}
                  aria-pressed={format === item}
                >
                  <span>{FORMAT_LABELS[item]}</span>
                  <span className={styles.formatPrice}>{formatPrice(release.prices[item])}</span>
                </button>
              ))}
            </div>

            <div className={styles.buyRow}>
              <button type="button" className="btn btn--lime" onClick={buy}>
                {added ? (
                  <>
                    ADDED [✓] <CheckIcon size={14} />
                  </>
                ) : (
                  <>BUY — {formatPrice(price)}</>
                )}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => playRelease(release)}
                aria-label={`Preview ${release.title} — simulated playback`}
              >
                <PlayIcon size={14} /> PLAY FULL EP
              </button>
            </div>
            <p className={styles.buyNote}>
              DIGITAL FILES INSTANT // VINYL SHIPS FROM BERLIN // DEMO CART, NO PAYMENT PROCESSED
            </p>
            {added && (
              <p className={styles.addedNote} role="status">
                ADDED TO CART: {release.title} [{FORMAT_LABELS[format]}] <Link href="/cart">[ OPEN CART → ]</Link>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className={styles.lower}>
        <section className={styles.trackSection} aria-labelledby="tracklist-title">
          <div className={styles.lowerHead}>
            <h2 id="tracklist-title" className={styles.lowerTitle}>
              TRACKLIST // <span>{release.tracks.length} TRANSMISSIONS</span>
            </h2>
            <span className={styles.lowerMeta}>CLICK A ROW TO PREVIEW // SIMULATED PLAYBACK</span>
          </div>

          <div className={styles.trackTable}>
            <div className={`${styles.trackRow} ${styles.trackHeader}`} aria-hidden="true">
              <span>NO.</span>
              <span>TITLE</span>
              <span>BPM</span>
              <span>KEY</span>
              <span>TIME</span>
              <span>PLAY</span>
            </div>
            {release.tracks.map((track) => {
              const active = isThisPlaying === track.n;
              return (
                <div key={track.n} className={`${styles.trackRow} ${active ? styles.trackActive : ""}`}>
                  <span className={styles.trackNum}>{String(track.n).padStart(2, "0")}</span>
                  <span className={styles.trackTitle}>{track.title}</span>
                  <span className={styles.trackBpm}>{track.bpm} BPM</span>
                  <span className={styles.trackKey}>{track.key}</span>
                  <span className={styles.trackTime}>{track.duration}</span>
                  <button
                    type="button"
                    className={styles.trackPlay}
                    onClick={() => {
                      if (active) {
                        toggle();
                      } else {
                        playRelease(release, track.n);
                      }
                    }}
                    aria-pressed={active}
                    aria-label={`${active ? "Pause" : "Play"} ${track.title} — simulated preview`}
                  >
                    {active ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <aside className={styles.credits} aria-labelledby="credits-title">
          <div className={styles.lowerHead}>
            <h2 id="credits-title" className={styles.lowerTitle}>
              CREDITS // <span>TRANSMISSION DATA</span>
            </h2>
            <span className={styles.lowerMeta}>{release.released}</span>
          </div>
          <dl className={styles.creditList}>
            {release.credits.map((credit) => (
              <div key={credit.role}>
                <dt>{credit.role}</dt>
                <dd>{credit.name}</dd>
              </div>
            ))}
            <div>
              <dt>CATALOGUE</dt>
              <dd>
                {release.cat} // SONAR DIGITAL ARCHIVE
              </dd>
            </div>
            <div>
              <dt>FORMATS AVAILABLE</dt>
              <dd>{release.formats.map((item) => FORMAT_LABELS[item]).join(" / ")}</dd>
            </div>
          </dl>
          <div className={styles.pressNote}>
            <span className="dot dot--live" aria-hidden="true" />
            PRESSED IN LIMITED QUANTITIES. NO REPRESS GUARANTEE.
          </div>
        </aside>
      </div>
    </div>
  );
}
