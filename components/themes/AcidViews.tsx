"use client";

import Link from "next/link";
import Hero from "@/components/Hero";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import CatalogueDispatch from "@/components/CatalogueDispatch";
import ArtistRoster from "@/components/ArtistRoster";
import NightsRadar from "@/components/NightsRadar";
import NewsletterDispatch from "@/components/NewsletterDispatch";
import CatalogueBrowser from "@/components/CatalogueBrowser";
import PageIntro from "@/components/PageIntro";
import { ArrowRightIcon } from "@/components/Icons";
import { nights, releases } from "@/lib/data";
import styles from "@/app/page.module.css";
import catalogueStyles from "@/app/catalogue/catalogue.module.css";
import artistStyles from "@/app/artists/artists.module.css";
import nightStyles from "@/app/nights/nights.module.css";

const process = [
  {
    n: "01",
    title: "ANALOG SATURATION",
    copy: 'Every master recording is printed through custom 1/2" magnetic tape loops and discrete Germanium transistors before digital mastering translation.',
  },
  {
    n: "02",
    title: "VACUUM-TUBE MASTERING",
    copy: "High-voltage equalization running on bespoke Telefunken tubes from 1968, preserving ultra-low harmonic distortion between 20Hz and 65Hz.",
  },
  {
    n: "03",
    title: "ALGORITHMIC SEQUENCING",
    copy: "Polyrhythmic matrixes generated via deterministic cellular automata models, translated straight into micro-tonal CV voltage for analog synths.",
  },
];

export function AcidHome() {
  return (
    <>
      <Hero />
      <FeaturedSpotlight />
      <CatalogueDispatch />

      <section className="section section--panel" id="artists" aria-labelledby="artists-title">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">[ ROSTER // ACTIVE RESIDENTS ]</p>
              <h2 id="artists-title" className="h2">
                ARTISTS IN RESIDENCE
              </h2>
            </div>
            <p className={styles.headMeta}>
              SCANNING FREQUENCIES: 4 ACTIVE SYSTEM TRANSMITTERS
              <br />
              <Link href="/artists" className={styles.headLink}>
                OPEN FULL ROSTER <ArrowRightIcon size={12} />
              </Link>
            </p>
          </div>
          <ArtistRoster />
          <div className={styles.rowFoot}>
            <span>BERLIN / REYKJAVIK / LONDON / TBILISI</span>
            <Link href="/artists" className="textBtn">
              [ VIEW ARTIST DOSSIERS ]
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="events" aria-labelledby="events-title">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">[ RADAR // GLOBAL TRANSMISSIONS ]</p>
              <h2 id="events-title" className="h2">
                SONAR NIGHTS &amp; FESTIVAL RADAR
              </h2>
            </div>
            <p className={styles.headMeta}>SYNCHRONIZED MULTI-POINT CONCERTS // 2027—2028</p>
          </div>
          <NightsRadar limit={3} showAllLink />
        </div>
      </section>

      <section className={`section section--panel ${styles.manifesto}`} id="manifesto" aria-labelledby="manifesto-title">
        <div className={`${styles.manifestoGrid} gridDots`} aria-hidden="true" />
        <div className={`wrap ${styles.manifestoInner}`}>
          <div className={styles.manifestoHead}>
            <p className="eyebrow">[ SONAR MANIFESTO // CODEX 01 ]</p>
            <span className={styles.manifestoMeta}>ACOUSTIC PURISM STATEMENT</span>
          </div>
          <h2 id="manifesto-title" className="sr-only">
            Sonar manifesto
          </h2>
          <blockquote className={styles.quote}>
            “WE DO NOT PRODUCE ENTERTAINMENT. WE TRANSMIT{" "}
            <span className={styles.quoteAccent}>ARCHITECTURAL FREQUENCIES</span>.”
          </blockquote>

          <div className={styles.processGrid}>
            {process.map((item) => (
              <div key={item.n} className={styles.process}>
                <p className={styles.processNum}>
                  [{item.n}] {item.title}
                </p>
                <p className={styles.processCopy}>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterDispatch />
    </>
  );
}

export function AcidCatalogue({ query }: { query: string }) {
  return (
    <>
      <PageIntro
        kicker="[ INDEX // ARCHIVAL MATRIX ]"
        title={
          <>
            CATALOGUE <span className={catalogueStyles.accent}>DISPATCHES</span>
          </>
        }
        lede="Every transmission in the archive matrix. Filter by format and genre, search by catalogue number, then open the dossier for tracklists, credits and master specifications."
        meta={
          <dl className={catalogueStyles.stats}>
            <div>
              <dt>ARCHIVE TOTAL</dt>
              <dd>142</dd>
            </div>
            <div>
              <dt>VISIBLE DISPATCHES</dt>
              <dd className={catalogueStyles.cyan}>{String(releases.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>FORMATS</dt>
              <dd>V / D / C</dd>
            </div>
          </dl>
        }
      />
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">Catalogue</h2>
          <CatalogueBrowser initialQuery={query} />
        </div>
      </section>
    </>
  );
}

export function AcidArtists() {
  return (
    <>
      <PageIntro
        kicker="[ ROSTER // ACTIVE RESIDENTS ]"
        title={
          <>
            ARTISTS IN <span className={artistStyles.accent}>RESIDENCE</span>
          </>
        }
        lede="Four active system transmitters. Each dossier documents discipline, residency, signature equipment and the releases currently in the archive matrix."
        meta={
          <div className={artistStyles.metaBox}>
            <span className={artistStyles.metaLive}>
              <span className="dot dot--live" aria-hidden="true" /> SCANNING FREQUENCIES
            </span>
            <span>04 ACTIVE SYSTEM TRANSMITTERS</span>
            <span className={artistStyles.metaCyan}>BERLIN / REYKJAVIK / LONDON / TBILISI</span>
          </div>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">[ DOSSIER INDEX // 01—04 ]</p>
              <h2 className="h2">
                TRANSMITTER <span>REGISTRY</span>
              </h2>
            </div>
            <p className={artistStyles.note}>SELECT A TRANSMITTER TO OPEN THE FULL DOSSIER →</p>
          </div>
          <ArtistRoster />
        </div>
      </section>

      <section className="section section--panel">
        <div className={`wrap ${artistStyles.bottom}`}>
          <div>
            <p className="eyebrow">[ RESIDENCY // OPEN CALL ]</p>
            <h2 className={`h2 ${artistStyles.bottomTitle}`}>
              THE ROSTER IS <span>NOT CLOSED</span>
            </h2>
            <p className={artistStyles.bottomCopy}>
              SONAR keeps four active residents and a rotating field of collaborators. Demos are read from links
              only; no uploads, no accounts. Response window: 14 working days.
            </p>
          </div>
          <div className={artistStyles.bottomActions}>
            <Link href="/#dispatch" className="btn btn--lime">
              [ JOIN DISPATCH LIST ]
            </Link>
            <Link href="/catalogue" className="btn btn--ghost">
              [ BROWSE CATALOGUE ]
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function AcidNights() {
  const low = nights.filter((night) => night.status === "low").length;
  const available = nights.filter((night) => night.status === "available").length;
  const soldout = nights.filter((night) => night.status === "soldout").length;

  return (
    <>
      <PageIntro
        kicker="[ RADAR // GLOBAL TRANSMISSIONS ]"
        title={
          <>
            SONAR NIGHTS &amp; <span className={nightStyles.accent}>FESTIVAL RADAR</span>
          </>
        }
        lede="Synchronized multi-point concerts across six nodes. Capacity is published live; sold-out transmissions route to a waitlist, low-ticket warnings are issued by the venue, not the label."
        meta={
          <dl className={nightStyles.stats}>
            <div>
              <dt>TRANSMISSIONS</dt>
              <dd>{String(nights.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>AVAILABLE</dt>
              <dd className={nightStyles.cyan}>{String(available).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>LOW STOCK</dt>
              <dd className={nightStyles.warn}>{String(low).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>SOLD OUT</dt>
              <dd className={nightStyles.danger}>{String(soldout).padStart(2, "0")}</dd>
            </div>
          </dl>
        }
      />

      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">Festival radar</h2>
          <NightsRadar withFilters />
        </div>
      </section>

      <section className="section section--panel">
        <div className={`wrap ${nightStyles.policy}`}>
          <div>
            <p className="eyebrow">[ TICKET PROTOCOL // 01 ]</p>
            <h2 className={nightStyles.policyTitle}>NO SECONDARY MARKET</h2>
            <p className={nightStyles.policyCopy}>
              Passes are name-linked at the door. Resale above face value voids the pass without refund. The
              waitlist is the only sanctioned return channel.
            </p>
          </div>
          <div>
            <p className="eyebrow">[ WAITLIST PROTOCOL // 02 ]</p>
            <h2 className={nightStyles.policyTitle}>RETURNS IN ORDER</h2>
            <p className={nightStyles.policyCopy}>
              Returned passes are released to the waitlist in order of receipt. One entry per email per
              transmission. Duplicate entries are discarded silently.
            </p>
          </div>
          <div>
            <p className="eyebrow">[ ACCESS PROTOCOL // 03 ]</p>
            <h2 className={nightStyles.policyTitle}>EAR PROTECTION PROVIDED</h2>
            <p className={nightStyles.policyCopy}>
              Sub-bass systems run at 24Hz. Structural surveys are completed for every custom array. Ask the door
              for ear protection; it is free and not a statement.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
