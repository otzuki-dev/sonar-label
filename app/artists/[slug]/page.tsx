import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReleaseCard from "@/components/ReleaseCard";
import { getArtist, getArtistReleases, artists, nights } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/Icons";
import styles from "./artist.module.css";

export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return { title: "Artist not found" };
  return {
    title: `${artist.name} — Artist Dossier`,
    description: artist.bio[0],
  };
}

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  const index = artists.findIndex((item) => item.slug === artist.slug) + 1;
  const artistReleases = getArtistReleases(artist.slug);
  const appearances = nights.filter((night) => night.lineup.toUpperCase().includes(artist.name));

  return (
    <>
      <div className={styles.top}>
        <div className={`${styles.grid} gridDots`} aria-hidden="true" />
        <div className={`wrap ${styles.topInner}`}>
          <div className={styles.crumbRow}>
            <Link href="/artists" className={styles.back}>
              ← ROSTER
            </Link>
            <span aria-hidden="true">/</span>
            <span>TRANSMITTER {String(index).padStart(2, "0")}</span>
            <span aria-hidden="true">/</span>
            <span className={styles.crumbMuted}>ACTIVE RESIDENT</span>
          </div>

          <div className={styles.headGrid}>
            <div className={styles.nameCol}>
              <p className="eyebrow">[ ARTIST DOSSIER // {String(index).padStart(2, "0")} ]</p>
              <h1 className={styles.name}>{artist.name}</h1>
              <p className={styles.discipline}>{artist.discipline}</p>
            </div>

            <dl className={styles.facts}>
              <div>
                <dt>RESIDENCY</dt>
                <dd>{artist.residency}</dd>
              </div>
              <div>
                <dt>STATUS</dt>
                <dd className={styles.live}>
                  <span className="dot dot--live" aria-hidden="true" /> TRANSMITTING
                </dd>
              </div>
              <div className={styles.wide}>
                <dt>SIGNATURE</dt>
                <dd className={styles.small}>{artist.signature}</dd>
              </div>
              <div className={styles.wide}>
                <dt>ARCHIVE ENTRIES</dt>
                <dd>
                  {String(artistReleases.length).padStart(2, "0")}{" "}
                  <span className={styles.factMuted}>RELEASES IN MATRIX</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <section className="section">
        <div className={`wrap ${styles.bodyGrid}`}>
          <div className={styles.bioCol}>
            <p className="eyebrow">[ BIOGRAPHY // FIELD NOTES ]</p>
            {artist.bio.map((paragraph) => (
              <p key={paragraph} className={styles.bio}>
                {paragraph}
              </p>
            ))}
          </div>

          <aside className={styles.sideCol} aria-labelledby="artist-links-title">
            <div className={styles.signalBox}>
              <span className={styles.signalHead}>
                <span className="dot dot--live" aria-hidden="true" /> SIGNAL SNAPSHOT
              </span>
              <div className={styles.signalRow}>
                <span>DISCIPLINE</span>
                <span>{artist.discipline}</span>
              </div>
              <div className={styles.signalRow}>
                <span>BASE</span>
                <span>{artist.residency}</span>
              </div>
              <div className={styles.signalRow}>
                <span>CHAIN</span>
                <span>{artist.signature}</span>
              </div>
              <div className={styles.signalRow}>
                <span>CATALOGUE</span>
                <span>
                  {artistReleases.map((release) => release.cat).join(" / ") || "FIELD COLLABORATIONS"}
                </span>
              </div>
            </div>

            <h2 id="artist-links-title" className={styles.linksTitle}>
              [ EXTERNAL / INTERNAL LINKS ]
            </h2>
            <ul className={styles.linkList}>
              {artist.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link href={link.href}>
                      {link.label} <ArrowUpRightIcon size={12} />
                    </Link>
                  ) : (
                    <a href={link.href}>
                      {link.label} <ArrowUpRightIcon size={12} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className={styles.linkNote}>
              BOOKING DESK OPERATES BERLIN HOURS. NO UNSOLICITED MASTERS BY POST.
            </p>
          </aside>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="artist-releases-title">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">[ DISCOGRAPHY // {artist.residency} NODE ]</p>
              <h2 id="artist-releases-title" className="h2">
                {artist.name} <span>IN THE ARCHIVE</span>
              </h2>
            </div>
            <Link href={`/catalogue?q=${encodeURIComponent(artist.name)}`} className="textBtn">
              [ FILTER FULL CATALOGUE ]
            </Link>
          </div>
          {artistReleases.length > 0 ? (
            <div className={styles.releases}>
              {artistReleases.map((release) => (
                <ReleaseCard key={release.slug} release={release} />
              ))}
            </div>
          ) : (
            <p className={styles.empty}>NO SOLO ENTRIES. SEE COLLABORATIONS IN THE FULL CATALOGUE.</p>
          )}
        </div>
      </section>

      {appearances.length > 0 && (
        <section className="section" aria-labelledby="artist-nights-title">
          <div className="wrap">
            <div className="sectionHead">
              <div>
                <p className="eyebrow">[ RADAR // LIVE APPEARANCES ]</p>
                <h2 id="artist-nights-title" className="h2">
                  SCHEDULED <span>TRANSMISSIONS</span>
                </h2>
              </div>
              <Link href="/nights" className="textBtn">
                [ FULL RADAR ]
              </Link>
            </div>
            <ul className={styles.nightList}>
              {appearances.map((night) => (
                <li key={night.id}>
                  <Link href="/nights" className={styles.nightRow}>
                    <span className={styles.nightDate}>
                      {night.day} {night.month} {night.year}
                    </span>
                    <span className={styles.nightTitle}>{night.title}</span>
                    <span className={styles.nightVenue}>{night.venue}</span>
                    <span className={`chip ${night.status === "soldout" ? "chip--danger" : night.status === "low" ? "" : "chip--cyan"}`}>
                      {night.status === "soldout" ? "SOLD OUT" : night.status === "low" ? "LOW TICKETS" : "AVAILABLE"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
