"use client";

import Link from "next/link";
import { useState } from "react";
import { nights, releases } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { usePlayer } from "@/components/PlayerProvider";
import NightsRadar from "@/components/NightsRadar";
import NewsletterDispatch from "@/components/NewsletterDispatch";
import ArtistRoster from "@/components/ArtistRoster";
import CatalogueBrowser from "@/components/CatalogueBrowser";
import { ArrowRightIcon } from "@/components/Icons";
import styles from "./phosphor.module.css";

const featured = releases.find((release) => release.featured) ?? releases[0];

const boot = [
  { tag: ">", text: "BOOT: SPECTRUM 24Hz—192kHz", state: "[OK]", note: "1.2ms" },
  { tag: ">", text: "DSP: TUBE-SATURATION CHAIN", state: "[OK]", note: "STABLE" },
  { tag: ">", text: "ARCHIVE: 142 DISPATCHES MOUNTED", state: "[OK]", note: "RW" },
  { tag: ">", text: "SIGNAL: SUB-HARMONIC KINETICS DETECTED", state: "[LOCK]", note: "138.00" },
];

const pillars = [
  {
    n: "[01]",
    title: "ANALOG MAGNETIC BIAS",
    copy: "Masters printed through custom 1/2\" tape loops and discrete germanium transistors before digital translation.",
  },
  {
    n: "[02]",
    title: "VACUUM-TUBE MASTERING",
    copy: "High-voltage equalization on bespoke Telefunken tubes, preserving harmonic distortion between 20Hz and 65Hz.",
  },
  {
    n: "[03]",
    title: "ALGORITHMIC SEQUENCING",
    copy: "Deterministic cellular automata translated into micro-tonal control voltage for analog synthesis arrays.",
  },
];

export function PhosphorHome() {
  const { add } = useCart();
  const { playRelease } = usePlayer();
  const [added, setAdded] = useState(false);
  const [track, setTrack] = useState(0);

  function addFeatured() {
    add(featured.slug, "digital");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className={`${styles.page} ${styles.home}`}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className="wrap">
          <div className={styles.frame}>
            <div className={styles.frameMeta}>
              <span>
                SESSION: 2026.11.29 // TTY0 // <b>LINK ACTIVE</b>
              </span>
              <span>NODE: BERLIN-KRAFTWERK-01</span>
              <span>BUF 0.00% // 24-BIT</span>
            </div>

            <h1 id="hero-title" className={styles.h1}>
              SUB-HARMONIC KINETICS
              <em>[SIGNAL DETECTED]</em>
            </h1>

            <p className={styles.lede}>
              &gt; High-voltage analog synthesis, multi-point spatial ambisonics and heavy tape saturation.
              Operating out of sub-oceanic listening stations in Berlin, Tokyo and London. Deconstructing physical
              club acoustics through brutalist vector telemetry.
            </p>

            <div className={styles.bootLog}>
              {boot.map((line) => (
                <p key={line.text} className={styles.bootLine}>
                  <span>{line.tag}</span>
                  <span>{line.text}</span>
                  <span className={styles.bootOk}>{line.state}</span>
                  <span className={styles.bootDim}>{line.note}</span>
                </p>
              ))}
              <p className={styles.bootLine}>
                <span>&gt;</span>
                <span>
                  READY FOR INPUT <i className={styles.caret} aria-hidden="true" />
                </span>
              </p>
            </div>

            <div className={styles.actions}>
              <Link href="/catalogue" className={styles.action}>
                [ CATALOGUE DISPATCH ]
              </Link>
              <button type="button" className={`${styles.action} ${styles.actionGhost}`} onClick={() => playRelease(featured)}>
                [ VIEW RECEIVER ]
              </button>
            </div>

            <p className={styles.keyHints} aria-hidden="true">
              <kbd>[F1]</kbd> CATALOGUE <kbd>[F2]</kbd> ARTISTS <kbd>[F3]</kbd> NIGHTS <kbd>[ENTER]</kbd> STREAM
            </p>

            <dl className={styles.metrics}>
              <div className={styles.metric}>
                <dt>CATALOGUE RELEASES</dt>
                <dd>
                  142 <span>[ACTIVE]</span>
                </dd>
              </div>
              <div className={styles.metric}>
                <dt>ARTIST RESIDENTS</dt>
                <dd>
                  38 <span>[TRANSMITTING]</span>
                </dd>
              </div>
              <div className={styles.metric}>
                <dt>MASTER CLOCK</dt>
                <dd>
                  138.00 <span>BPM</span>
                </dd>
              </div>
              <div className={styles.metric}>
                <dt>SIGNAL SECURITY</dt>
                <dd>
                  24-BIT <span>ENCRYPT</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.section} id="spotlight" aria-labelledby="spotlight-title">
        <div className="wrap">
          <div className={styles.secHead}>
            <div>
              <span className={styles.secKicker}>[SPOTLIGHT: HARD-REEL LOG // SNR-089]</span>
              <h2 id="spotlight-title" className={styles.secTitle}>
                Spotlight // {featured.title}
              </h2>
            </div>
            <span className={styles.secRight}>REEL: 4 TRACKS // 140 BPM // {featured.runtime}</span>
          </div>

          <div className={styles.spotlight}>
            <div className={styles.spotArt}>
              <img
                src={featured.artwork}
                alt={`Artwork for ${featured.title}`}
                width={480}
                height={480}
              />
            </div>
            <div className={styles.spotBody}>
              <h3 className={styles.spotTitle}>{featured.title}</h3>
              <p className={styles.spotMeta}>
                {featured.artist} // {featured.genre} // <b>{featured.masteredAt}</b>
                <br />
                {featured.description}
              </p>
              <div className={styles.spotTracks}>
                {featured.tracks.map((item, index) => (
                  <button
                    key={item.n}
                    type="button"
                    className={styles.spotRow}
                    onClick={() => {
                      setTrack(index);
                      playRelease(featured, item.n);
                    }}
                    aria-pressed={track === index}
                  >
                    <span className={styles.spotRowNum}>{String(item.n).padStart(2, "0")}</span>
                    <span>{item.title}</span>
                    <span className={styles.spotRowTime}>{item.key}</span>
                    <span className={styles.spotRowTime}>{item.duration}</span>
                  </button>
                ))}
              </div>
              <div className={styles.spotActions}>
                <button type="button" className={styles.action} onClick={addFeatured}>
                  {added ? "[ ADDED ]" : `[ ACQUIRE €${featured.prices.digital}.00 ]`}
                </button>
                <Link href={`/catalogue/${featured.slug}`} className={`${styles.action} ${styles.actionGhost}`}>
                  [ OPEN DOSSIER ]
                </Link>
              </div>
              <p className={styles.spotNote}>DIGITAL FLAC + 24-BIT WAV // SIMULATED PLAYER // NO AUDIO STREAM</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="releases" aria-labelledby="releases-title">
        <div className="wrap">
          <div className={styles.secHead}>
            <div>
              <span className={styles.secKicker}>[CATALOGUE DISPATCHES // FLOPPY DISK &amp; REEL MANIFESTS]</span>
              <h2 id="releases-title" className={styles.secTitle}>
                Catalogue_Table
              </h2>
            </div>
            <Link href="/catalogue" className={styles.secLink}>
              [FULL ARCHIVE &gt;&gt;]
            </Link>
          </div>
          <CatalogueBrowser variant="phosphor" limit={4} />
        </div>
      </section>

      <section className={styles.section} id="artists" aria-labelledby="artists-title">
        <div className="wrap">
          <div className={styles.secHead}>
            <div>
              <span className={styles.secKicker}>[CLASSIFIED INTELLIGENCE DOSSIER // RESIDENTS REGISTRY]</span>
              <h2 id="artists-title" className={styles.secTitle}>
                Active_Agents
              </h2>
            </div>
            <span className={styles.secRight}>CLEARANCE LEVEL: 04 // BERLIN</span>
          </div>
          <ArtistRoster variant="phosphor" />
        </div>
      </section>

      <section className={styles.section} id="events" aria-labelledby="events-title">
        <div className="wrap">
          <div className={styles.secHead}>
            <div>
              <span className={styles.secKicker}>[SYNCHRONIZED CONCERT TRANSMISSIONS &amp; RADAR NODES]</span>
              <h2 id="events-title" className={styles.secTitle}>
                Night_Registry
              </h2>
            </div>
            <Link href="/nights" className={styles.secLink}>
              [FULL RADAR &gt;&gt;]
            </Link>
          </div>
          <NightsRadar variant="phosphor" limit={4} />
        </div>
      </section>

      <section className={styles.manifesto} id="manifesto" aria-labelledby="manifesto-title">
        <div className="wrap">
          <div className={styles.manifestoBox}>
            <p className={styles.manifestoKicker}>[CODEX 01: ACOUSTIC PURISM STATEMENT]</p>
            <h2 id="manifesto-title" className="sr-only">
              Sonar manifesto
            </h2>
            <blockquote className={styles.quote}>
              “WE DO NOT PRODUCE ENTERTAINMENT. WE TRANSMIT <span>ARCHITECTURAL FREQUENCIES</span>.”
            </blockquote>
            <div className={styles.pillars}>
              {pillars.map((pillar) => (
                <div key={pillar.n}>
                  <p className={styles.pillarNum}>{pillar.n}</p>
                  <p className={styles.pillarCopy}>
                    <strong>{pillar.title}</strong> — {pillar.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterDispatch variant="phosphor" />
    </div>
  );
}

export function PhosphorCatalogueView({ query }: { query: string }) {
  return (
    <div className={styles.page}>
      <section className={styles.head} aria-labelledby="page-title">
        <div className="wrap">
          <p className={styles.headKicker}>&gt; MOUNT /ARCHIVE/CATALOGUE --READ-ONLY</p>
          <h1 id="page-title" className={styles.headTitle}>
            CATALOGUE<span>_DISPATCHES</span>
          </h1>
          <p className={styles.headLede}>
            &gt; Every transmission in the archive matrix. Grep by title, artist or catalogue number. Filter by
            format and genre. Open a dossier for tracklists, credits and master specifications.
          </p>
          <div className={styles.headStats}>
            <span>
              ARCHIVE <b>142</b>
            </span>
            <span>
              VISIBLE <b>{String(releases.length).padStart(2, "0")}</b>
            </span>
            <span>
              FORMATS <b>V / D / C</b>
            </span>
            <span>
              STATE <b>[OK]</b>
            </span>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className="wrap">
          <h2 className="sr-only">Catalogue</h2>
          <CatalogueBrowser variant="phosphor" initialQuery={query} />
        </div>
      </section>
    </div>
  );
}

export function PhosphorArtistsView() {
  return (
    <div className={styles.page}>
      <section className={styles.head} aria-labelledby="page-title">
        <div className="wrap">
          <p className={styles.headKicker}>&gt; DUMP /ROSTER/AGENTS --VERBOSE</p>
          <h1 id="page-title" className={styles.headTitle}>
            RESIDENT<span>_AGENTS</span>
          </h1>
          <p className={styles.headLede}>
            &gt; Four active system transmitters. Each dossier documents discipline, residency, signature equipment
            and the releases currently in the archive matrix.
          </p>
          <div className={styles.headStats}>
            <span>
              AGENTS <b>04</b>
            </span>
            <span>
              NODES <b>BER / RVK / LDN / TBS</b>
            </span>
            <span>
              CLEARANCE <b>LEVEL 4</b>
            </span>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className="wrap">
          <ArtistRoster variant="phosphor" />
        </div>
      </section>
      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.ctaBand}>
            <h2 className={styles.ctaBandTitle}>The roster is not closed</h2>
            <p className={styles.ctaBandCopy}>
              &gt; SONAR keeps four active residents and a rotating field of collaborators. Demos are read from
              links only; no uploads, no accounts. Response window: 14 working days.
            </p>
            <div className={styles.ctaBandRow}>
              <Link href="/#dispatch" className={styles.action}>
                [ JOIN DISPATCH ]
              </Link>
              <Link href="/catalogue" className={`${styles.action} ${styles.actionGhost}`}>
                [ BROWSE CATALOGUE ]
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PhosphorNightsView() {
  return (
    <div className={styles.page}>
      <section className={styles.head} aria-labelledby="page-title">
        <div className="wrap">
          <p className={styles.headKicker}>&gt; RADAR --SCAN --ALL-NODES</p>
          <h1 id="page-title" className={styles.headTitle}>
            NIGHT<span>_REGISTRY</span>
          </h1>
          <p className={styles.headLede}>
            &gt; Synchronized multi-point concerts across six nodes. Capacity is published live; sold-out
            transmissions route to a waitlist, low-ticket warnings are issued by the venue.
          </p>
          <div className={styles.headStats}>
            <span>
              NODES <b>{String(nights.length).padStart(2, "0")}</b>
            </span>
            <span>
              AVAILABLE <b>{String(nights.filter((n) => n.status === "available").length).padStart(2, "0")}</b>
            </span>
            <span>
              LOW <b>{String(nights.filter((n) => n.status === "low").length).padStart(2, "0")}</b>
            </span>
            <span>
              SOLD OUT <b>{String(nights.filter((n) => n.status === "soldout").length).padStart(2, "0")}</b>
            </span>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className="wrap">
          <h2 className="sr-only">Festival radar</h2>
          <NightsRadar variant="phosphor" withFilters />
        </div>
      </section>
      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.ctaBand}>
            <h2 className={styles.ctaBandTitle}>Access protocols</h2>
            <p className={styles.ctaBandCopy}>
              &gt; PASSES ARE NAME-LINKED AT THE DOOR. RESALE ABOVE FACE VALUE VOIDS THE PASS WITHOUT REFUND. THE
              WAITLIST IS THE ONLY SANCTIONED RETURN CHANNEL. SUB-BASS SYSTEMS RUN AT 24HZ; EAR PROTECTION IS FREE
              AT THE DOOR.
            </p>
          </div>
        </div>
      </section>
      <div className={styles.secRight} style={{ padding: "0 var(--gutter) 24px" }}>
        <ArrowRightIcon size={12} /> END OF RADAR OUTPUT
      </div>
    </div>
  );
}
