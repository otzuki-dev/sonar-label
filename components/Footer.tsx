"use client";

import Link from "next/link";
import LiveHud from "./LiveHud";
import { useTheme } from "./ThemeProvider";
import styles from "./Footer.module.css";

const index = [
  { label: "FEATURED RELEASE [SNR-089]", href: "/catalogue/cybernetic-hydraulics" },
  { label: "COMPLETE AUDIO CATALOG", href: "/catalogue" },
  { label: "ARTISTS RESIDENCY ROSTER", href: "/artists" },
  { label: "GLOBAL CONCERT RADAR", href: "/nights" },
  { label: "SONIC BLUEPRINT MANIFESTO", href: "/#manifesto" },
];

const signals = [
  { label: "CATALOGUE DISPATCHES", href: "/catalogue" },
  { label: "ARTIST DOSSIERS", href: "/artists" },
  { label: "FESTIVAL RADAR", href: "/nights" },
  { label: "DIRECT DUBPLATES & STEMS", href: "/#dispatch" },
];

export default function Footer() {
  const { theme } = useTheme();

  if (theme === "phosphor") {
    return (
      <footer className={`${styles.footer} ${styles.termFooter}`}>
        <div className={`wrap ${styles.termGrid}`}>
          <div>
            <p className={styles.colTitle}>[EOF] SONAR_ARCHIVE</p>
            <p className={styles.blurb}>
              EXPERIMENTAL SOUND ARCHITECTURE // RECORD IMPRINT // FESTIVAL ECOSYSTEM
              <br />
              BERLIN — TOKYO — LONDON // INDEPENDENT SINCE 2019
            </p>
          </div>
          <div>
            <p className={styles.colTitle}>[ROUTES]</p>
            <ul className={styles.list}>
              {signals.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>&gt; {item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.colTitle}>[TELEMETRY]</p>
            <div className={styles.telemetryPlain}>
              <div>NODE: BER-01 [OK]</div>
              <div>CLOCK: 48.000 kHz</div>
              <div>LATENCY: 1.2ms [STABLE]</div>
              <div>BUFFER: 0.00%</div>
            </div>
          </div>
        </div>
        <div className={`wrap ${styles.termBottom}`}>
          <span>© 2026 SONAR DIGITAL ARCHIVE // ALL FREQUENCIES RESERVED</span>
          <span>END OF TRANSMISSION // LOC 52.5200°N 13.4050°E</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            <span className="dot" aria-hidden="true" />
            SONAR ARCHIVE
          </Link>
          <p className={styles.blurb}>
            Experimental sound architecture laboratory, record imprint and festival ecosystem. Operating out of
            Berlin, Tokyo and London.
          </p>
          <p className={styles.small}>INDEPENDENT SINCE 2019 // 24-BIT ONLY</p>
        </div>

        <div>
          <h2 className={styles.colTitle}>[ INDEX SECTIONS ]</h2>
          <ul className={styles.list}>
            {index.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>→ {item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.colTitle}>[ SIGNAL ROUTES ]</h2>
          <ul className={styles.list}>
            {signals.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>→ {item.label}</Link>
              </li>
            ))}
            <li>
              <a href="mailto:desk@sonar.archive">→ A&amp;R DESK [EMAIL]</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={styles.colTitle}>[ SYSTEM TELEMETRY ]</h2>
          <div className={styles.telemetry}>
            <div className={styles.telemetryLime}>SERVER NODE: BER-01 [OK]</div>
            <div>MASTER CLOCK: 48.000 kHz</div>
            <div>DSP ENGINES: REVI-4 ACTIVE</div>
            <div className={styles.telemetryCyan}>LATENCY: 1.2ms [STABLE]</div>
            <div className={styles.hudRow}>
              <LiveHud />
            </div>
          </div>
        </div>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <div>© 2026 SONAR DIGITAL ARCHIVE // ALL FREQUENCIES RESERVED // BERLIN — TOKYO</div>
        <div className={styles.loc}>
          <span>LOC: 52.5200° N, 13.4050° E</span>
          <span className={styles.sep} aria-hidden="true">
            ◆
          </span>
          <span className={styles.status}>STATUS: BROADCASTING LIVE</span>
        </div>
      </div>
    </footer>
  );
}
