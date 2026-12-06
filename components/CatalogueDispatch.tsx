"use client";

import Link from "next/link";
import { useState } from "react";
import { releases, type Format } from "@/lib/data";
import ReleaseCard from "./ReleaseCard";
import styles from "./CatalogueDispatch.module.css";

const dispatches = releases.filter((release) => !release.featured).slice(0, 4);

const filters: { key: "all" | Format; label: string }[] = [
  { key: "all", label: "ALL RELEASES" },
  { key: "vinyl", label: "VINYL [04]" },
  { key: "digital", label: "DIGITAL [42]" },
  { key: "cassette", label: "CASSETTE [18]" },
];

export default function CatalogueDispatch() {
  const [filter, setFilter] = useState<"all" | Format>("all");
  const shown = filter === "all" ? dispatches : dispatches.filter((release) => release.formats.includes(filter));

  return (
    <section className="section" id="releases" aria-labelledby="releases-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">[ INDEX // ARCHIVAL MATRIX ]</p>
            <h2 id="releases-title" className="h2">
              CATALOGUE DISPATCHES
            </h2>
          </div>
          <div className={styles.toolbar}>
            <div className={styles.tabs} role="group" aria-label="Filter latest dispatches by format">
              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={styles.tab}
                  onClick={() => setFilter(item.key)}
                  aria-pressed={filter === item.key}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <Link href="/catalogue" className={styles.fullIndex}>
              FULL INDEX [142] →
            </Link>
          </div>
        </div>

        {shown.length > 0 ? (
          <div className={styles.grid}>
            {shown.map((release, index) => (
              <ReleaseCard key={release.slug} release={release} priority={index < 2} />
            ))}
          </div>
        ) : (
          <p className={styles.empty} role="status">
            NO DISPATCHES IN THIS FORMAT. <button type="button" onClick={() => setFilter("all")}>[ RESET ]</button>
          </p>
        )}

        <div className={styles.footNote}>
          <span>SHOWING {String(shown.length).padStart(2, "0")} / 04 LATEST DISPATCHES</span>
          <span>ARCHIVE TOTAL: 142 // SORTED BY TRANSMISSION DATE</span>
        </div>
      </div>
    </section>
  );
}
