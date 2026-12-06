"use client";

import Link from "next/link";
import { usePlayer } from "./PlayerProvider";
import { ArrowRightIcon, PlayIcon } from "./Icons";
import LiveHud from "./LiveHud";
import { releases } from "@/lib/data";
import styles from "./Hero.module.css";

const featured = releases.find((release) => release.featured);

export default function Hero() {
  const { playRelease } = usePlayer();

  return (
    <section className={`${styles.hero} scanlines`} aria-labelledby="hero-title">
      <div className={`${styles.grid} gridDots`} aria-hidden="true" />

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.topBand}>
          <div className={styles.radarState}>
            <span className="dot dot--live" aria-hidden="true" />
            <span className={styles.radarOn}>[RADAR-01 ACTIVE]</span>
            <span className={styles.topMeta}>FREQ: 24Hz - 192kHz // LATENCY: 1.2ms</span>
          </div>
          <div className={styles.topRight}>
            <span className={styles.coord}>COORD: 52.5200° N, 13.4050° E [BERLIN HQ]</span>
            <span className={`chip ${styles.encrypt}`}>ENCRYPTED DSP</span>
            <LiveHud className={styles.hud} />
          </div>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.copy}>
            <div>
              <span className={styles.kicker}>[ ARCHIVAL AUDIO PLATFORM &amp; EXPERIMENTAL FESTIVAL ]</span>
            </div>
            <h1 id="hero-title" className={styles.title}>
              <span className={styles.lineWhite}>
                SONAR <span className={styles.slashes}>///</span>
              </span>
              <span className={styles.lineLime}>SUB-HARMONIC</span>
              <span className={styles.lineWhite}>ARCHITECTURE</span>
            </h1>
            <p className={styles.lede}>
              Pulsating sub-bass frequencies, generative multi-channel synthesis and tactile brutalist sound
              objects. We architect acoustic spaces for post-club digital physicalities.
            </p>
            <div className={styles.ctas}>
              <Link href="/#releases" className="btn btn--lime">
                <span>EXPLORE RELEASES [CATALOGUE]</span>
                <ArrowRightIcon size={15} />
              </Link>
              <button
                type="button"
                className={`btn btn--ghost ${styles.broadcast}`}
                onClick={() => featured && playRelease(featured)}
                aria-label={`Start simulated playback of ${featured?.title ?? "the featured release"}`}
              >
                <span className={styles.cyanDot} aria-hidden="true" />
                <span>STREAM LIVE BROADCAST [START]</span>
                <span className={styles.kbps}>192KBPS</span>
              </button>
            </div>
            <p className={styles.ctaNote}>
              [ BROADCAST IS A SIMULATED PLAYER — NO AUDIO STREAM IS TRANSMITTED ]
            </p>
          </div>

          <div className={styles.scopeWrap}>
            <div className={styles.scope}>
              <div className={styles.rings} aria-hidden="true" />
              <svg
                className={styles.radar}
                viewBox="0 0 440 440"
                role="img"
                aria-label="Animated radar scope visualisation: concentric rings, a rotating sweep and a cyan signal waveform"
              >
                <defs>
                  <linearGradient id="sweepFade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="var(--accent-2)" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g fill="none" stroke="var(--line-soft)" strokeWidth="1">
                  <circle cx="220" cy="220" r="196" strokeDasharray="3 7" opacity="0.8" />
                  <circle cx="220" cy="220" r="150" opacity="0.6" />
                  <circle cx="220" cy="220" r="104" opacity="0.5" />
                  <circle cx="220" cy="220" r="58" opacity="0.45" />
                  <path d="M24 220h392M220 24v392" opacity="0.55" />
                  <path d="M82 82l276 276M358 82 82 358" opacity="0.18" />
                </g>
                <g className={styles.sweepGroup}>
                  <path d="M220 220 L416 220 A196 196 0 0 1 318 390 Z" fill="url(#sweepFade)" />
                  <path d="M220 220 H416" stroke="var(--accent)" strokeWidth="1.4" />
                </g>
                <g className={styles.blips} fill="var(--accent)">
                  <circle cx="318" cy="158" r="3" />
                  <circle cx="142" cy="286" r="2.4" />
                  <circle cx="284" cy="322" r="2" />
                  <circle cx="168" cy="148" r="2.8" />
                </g>
                <path
                  className={styles.wave}
                  d="M58 220 C 78 190, 96 190, 114 220 S 150 250, 168 220 S 204 186, 222 220 S 258 254, 276 220 S 312 192, 330 220 S 366 248, 382 220"
                  fill="none"
                  stroke="var(--accent-2)"
                  strokeWidth="1.6"
                />
                <circle cx="220" cy="220" r="7" fill="var(--accent)" opacity="0.2" />
                <circle cx="220" cy="220" r="3" fill="var(--accent)" />
              </svg>

              <span className={styles.north} aria-hidden="true">
                000° // RADIAL NORTH
              </span>
              <span className={styles.south} aria-hidden="true">
                180° // S-ARRAY
              </span>
              <span className={styles.west} aria-hidden="true">
                270°
              </span>
              <span className={styles.east} aria-hidden="true">
                090°
              </span>
              <span className={styles.gain}>AUDIO GAIN: +6.4 dB</span>
            </div>
          </div>
        </div>

        <dl className={styles.metrics}>
          <div className={styles.metric}>
            <dt>LATEST RELEASE</dt>
            <dd>
              142 <span className={styles.limeNote}>[SON]</span>
            </dd>
          </div>
          <div className={styles.metric}>
            <dt>ARTISTS ROSTER</dt>
            <dd>
              38 <span className={styles.cyanNote}>[GLOBAL]</span>
            </dd>
          </div>
          <div className={styles.metric}>
            <dt>CURRENT MONTH BPM</dt>
            <dd className={styles.bpmValue}>
              158.00 <span className="dot dot--live" aria-hidden="true" />
            </dd>
          </div>
          <div className={styles.metric}>
            <dt>SIGNAL SECURITY</dt>
            <dd className={styles.cyanNote}>24-BIT ENCRYPT</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
