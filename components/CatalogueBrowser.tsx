"use client";

import { useMemo, useState } from "react";
import { genres, releases, type Format } from "@/lib/data";
import ReleaseCard from "./ReleaseCard";
import PhosphorTable from "./themes/PhosphorTable";
import { CloseIcon, SearchIcon } from "./Icons";
import type { Theme } from "./ThemeProvider";
import styles from "./CatalogueBrowser.module.css";
import phosphor from "./themes/phosphor.module.css";

type Sort = "newest" | "bpm-desc" | "bpm-asc" | "price-asc" | "price-desc";

const formats: { key: "all" | Format; label: string }[] = [
  { key: "all", label: "ALL FORMATS" },
  { key: "vinyl", label: "VINYL" },
  { key: "digital", label: "DIGITAL" },
  { key: "cassette", label: "CASSETTE" },
];

export default function CatalogueBrowser({
  initialQuery = "",
  variant = "acid",
  limit,
}: {
  initialQuery?: string;
  variant?: Theme;
  limit?: number;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [genre, setGenre] = useState("all");
  const [format, setFormat] = useState<"all" | Format>("all");
  const [sort, setSort] = useState<Sort>("newest");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = releases.filter((release) => {
      const matchesQuery =
        !needle ||
        [release.title, release.artist, release.cat, release.genre, release.key]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      const matchesGenre = genre === "all" || release.genre === genre;
      const matchesFormat = format === "all" || release.formats.includes(format);
      return matchesQuery && matchesGenre && matchesFormat;
    });

    const price = (value: typeof releases[number]) => value.prices[value.formats[0]];
    const sorted = [...filtered].sort((a, b) => {
      if (sort === "bpm-desc") return b.bpm - a.bpm;
      if (sort === "bpm-asc") return a.bpm - b.bpm;
      if (sort === "price-asc") return price(a) - price(b);
      if (sort === "price-desc") return price(b) - price(a);
      return releases.indexOf(a) - releases.indexOf(b);
    });
    return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
  }, [query, genre, format, sort, limit]);

  const hasFilters = query.trim() !== "" || genre !== "all" || format !== "all" || sort !== "newest";

  function reset() {
    setQuery("");
    setGenre("all");
    setFormat("all");
    setSort("newest");
  }

  if (variant === "phosphor") {
    return (
      <div>
        <div className={phosphor.toolbar}>
          <div className={phosphor.toolbarField}>
            <label htmlFor="ph-search" className={phosphor.toolbarLabel}>
              GREP ARCHIVE
            </label>
            <input
              id="ph-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="TITLE / ARTIST / CAT"
              autoComplete="off"
              className={phosphor.input}
            />
          </div>
          <div className={phosphor.toolbarField}>
            <label htmlFor="ph-sort" className={phosphor.toolbarLabel}>
              SORT
            </label>
            <select
              id="ph-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className={phosphor.select}
            >
              <option value="newest">DATE_DESC</option>
              <option value="bpm-desc">BPM_DESC</option>
              <option value="bpm-asc">BPM_ASC</option>
              <option value="price-asc">PRICE_ASC</option>
              <option value="price-desc">PRICE_DESC</option>
            </select>
          </div>
          {hasFilters && (
            <button type="button" className={phosphor.clear} onClick={reset}>
              [RESET]
            </button>
          )}
          <span className={phosphor.count} aria-live="polite">
            {String(results.length).padStart(2, "0")}/{String(releases.length).padStart(2, "0")} FILES
          </span>
        </div>

        <div className={phosphor.cmdRow} role="group" aria-label="Filter by format">
          <span>FORMAT:</span>
          {formats.map((item) => (
            <button
              key={item.key}
              type="button"
              className={phosphor.cmd}
              onClick={() => setFormat(item.key)}
              aria-pressed={format === item.key}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className={phosphor.cmdRow} role="group" aria-label="Filter by genre">
          <span>GENRE:</span>
          <button
            type="button"
            className={phosphor.cmd}
            onClick={() => setGenre("all")}
            aria-pressed={genre === "all"}
          >
            ALL
          </button>
          {genres.map((item) => (
            <button
              key={item}
              type="button"
              className={phosphor.cmd}
              onClick={() => setGenre(item)}
              aria-pressed={genre === item}
            >
              {item}
            </button>
          ))}
        </div>

        {results.length > 0 ? (
          <PhosphorTable items={results} caption={`SONAR ARCHIVE :: ${results.length} FILES :: SORT ${sort}`} />
        ) : (
          <p className={phosphor.empty}>
            NO FILES MATCH. <button type="button" onClick={reset}>[RESET]</button>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <label htmlFor="catalogue-search" className={styles.controlLabel}>
            SEARCH MATRIX
          </label>
          <div className={styles.searchBox}>
            <SearchIcon size={15} />
            <input
              id="catalogue-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="TITLE / ARTIST / CAT NUMBER / KEY"
              autoComplete="off"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <CloseIcon size={13} />
              </button>
            )}
          </div>
        </div>

        <div className={styles.sortWrap}>
          <label htmlFor="catalogue-sort" className={styles.controlLabel}>
            SORT ORDER
          </label>
          <select
            id="catalogue-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className={styles.select}
          >
            <option value="newest">TRANSMISSION — NEWEST</option>
            <option value="bpm-desc">BPM — HIGH TO LOW</option>
            <option value="bpm-asc">BPM — LOW TO HIGH</option>
            <option value="price-asc">PRICE — LOW TO HIGH</option>
            <option value="price-desc">PRICE — HIGH TO LOW</option>
          </select>
        </div>

        <div className={styles.count} aria-live="polite">
          <span className={styles.countValue}>{String(results.length).padStart(2, "0")}</span>
          <span>
            / {String(releases.length).padStart(2, "0")} DISPATCHES
            <br />
            ARCHIVE 142
          </span>
        </div>
      </div>

      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>FORMAT</span>
        <div className={styles.chips} role="group" aria-label="Filter by format">
          {formats.map((item) => (
            <button
              key={item.key}
              type="button"
              className={styles.chip}
              onClick={() => setFormat(item.key)}
              aria-pressed={format === item.key}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>GENRE</span>
        <div className={styles.chips} role="group" aria-label="Filter by genre">
          <button
            type="button"
            className={styles.chip}
            onClick={() => setGenre("all")}
            aria-pressed={genre === "all"}
          >
            ALL GENRES
          </button>
          {genres.map((item) => (
            <button
              key={item}
              type="button"
              className={styles.chip}
              onClick={() => setGenre(item)}
              aria-pressed={genre === item}
            >
              {item}
            </button>
          ))}
        </div>
        {hasFilters && (
          <button type="button" className={styles.reset} onClick={reset}>
            [ RESET FILTERS ]
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((release, index) => (
            <ReleaseCard key={release.slug} release={release} priority={index < 4} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>NO MATCHING TRANSMISSIONS IN THE ARCHIVE MATRIX.</p>
          <p className={styles.emptyHint}>
            QUERY: &ldquo;{query || "—"}&rdquo; // FORMAT: {format.toUpperCase()} // GENRE: {genre.toUpperCase()}
          </p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
            [ CLEAR QUERY ]
          </button>
        </div>
      )}
    </div>
  );
}
