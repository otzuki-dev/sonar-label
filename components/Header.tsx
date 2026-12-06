"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "./CartProvider";
import { useTheme } from "./ThemeProvider";
import { BagIcon, MenuIcon, SearchIcon, CloseIcon } from "./Icons";
import ThemeSwitcher from "./ThemeSwitcher";
import ArPortal from "./ArPortal";
import styles from "./Header.module.css";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nav = [
  { index: "01", label: "CATALOGUE", href: "/catalogue" },
  { index: "02", label: "RELEASES", href: "/#releases" },
  { index: "03", label: "RADAR", href: "/nights" },
  { index: "04", label: "ARTISTS", href: "/artists" },
  { index: "05", label: "MANIFESTS", href: "/#manifesto" },
  { index: "06", label: "ARCHIVE", href: "/catalogue" },
];

const termNav = [
  { label: "CATALOGUE", href: "/catalogue" },
  { label: "ARTISTS", href: "/artists" },
  { label: "NIGHTS", href: "/nights" },
  { label: "MANIFESTO", href: "/#manifesto" },
  { label: "ARCHIVE", href: "/catalogue" },
];

export default function Header() {
  const { count, hydrated } = useCart();
  const { theme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [arOpen, setArOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const qty = hydrated ? count : 0;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") {
        setMenuOpen(false);
        setArOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    setMenuOpen(false);
    const data = new FormData(event.currentTarget);
    if (!String(data.get("q") ?? "").trim()) {
      event.preventDefault();
    }
  }

  const searchForm = (id: string) => (
    <form action={`${BASE_PATH}/catalogue`} method="get" className={styles.search} role="search" onSubmit={onSearch}>
      <SearchIcon size={14} />
      <label htmlFor={id} className="sr-only">
        Search the catalogue
      </label>
      <input
        ref={id === "header-search" ? searchRef : undefined}
        id={id}
        name="q"
        type="search"
        placeholder={theme === "phosphor" ? "GREP..." : "SEARCH..."}
        autoComplete="off"
        className={styles.searchInput}
      />
      <kbd className={styles.kbd}>{theme === "phosphor" ? "/" : "⌘K"}</kbd>
    </form>
  );

  const menuButton = (
    <button
      type="button"
      className={styles.menuBtn}
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      onClick={() => setMenuOpen((value) => !value)}
    >
      {theme === "phosphor" ? (
        <span className={styles.menuText}>{menuOpen ? "[CLOSE]" : "[MENU]"}</span>
      ) : menuOpen ? (
        <CloseIcon size={18} />
      ) : (
        <MenuIcon size={18} />
      )}
    </button>
  );

  return (
    <>
      <header className={styles.header} data-variant={theme}>
        {theme === "phosphor" ? (
          <>
            <div className={`wrap ${styles.termBar}`}>
              <span className={styles.termOn}>SONAR-OS v4.2</span>
              <span>UPTIME 04:21:17</span>
              <span>24-BIT</span>
              <span className={styles.termHide}>NODE BER-01 [OK]</span>
              <span className={styles.termRight}>TTY0 // BUF 0.00%</span>
            </div>
            <div className={`wrap ${styles.termInner}`}>
              <Link href="/" className={styles.termBrand} aria-label="SONAR Audio Archive — home">
                <span aria-hidden="true">▌</span>SONAR<span className={styles.termBrandDim}>_ARCHIVE</span>
              </Link>
              <div className={styles.utilities}>
                {searchForm("header-search")}
                <Link href="/cart" className={styles.termCart} aria-label={`Cart, ${qty} items`}>
                  [CART {String(qty).padStart(2, "0")}]
                </Link>
                <button type="button" className={styles.termBtn} onClick={() => setArOpen(true)}>
                  [A&amp;R]
                </button>
                <ThemeSwitcher />
                {menuButton}
              </div>
            </div>
            <nav className={`wrap ${styles.termNav}`} aria-label="Primary">
              {termNav.map((item) => (
                <Link key={item.label} href={item.href} className={styles.termNavLink}>
                  <span aria-hidden="true">&gt;</span> {item.label}
                </Link>
              ))}
            </nav>
          </>
        ) : (
          <div className={`wrap ${styles.inner}`}>
            <Link href="/" className={styles.brand} aria-label="SONAR Audio Archive — home">
              <span className={`${styles.brandDot} dot dot--live`} aria-hidden="true" />
              <span className={styles.brandText}>
                <span className={styles.brandName}>
                  SONAR <span className={styles.slashes}>//</span> AUDIO ARCHIVE
                </span>
                <span className={styles.brandShort}>
                  SONAR <span className={styles.slashes}>//</span>
                </span>
                <span className={styles.brandMeta}>DSP NODE BER-01</span>
              </span>
            </Link>

            <nav className={styles.desktopNav} aria-label="Primary">
              {nav.map((item) => (
                <Link key={item.label} href={item.href} className={styles.navLink}>
                  <span className={styles.navIndex}>{item.index}.</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.utilities}>
              {searchForm("header-search")}

              <span className={styles.bitrate} aria-hidden="true">
                <span className="dot dot--live" /> [192KBPS]
              </span>

              <Link href="/cart" className={styles.cart} aria-label={`Cart, ${qty} items`}>
                <BagIcon size={15} />
                <span className={styles.cartLabel}>CART</span>
                <span className={styles.cartCount} aria-live="polite">
                  [{qty}]
                </span>
              </Link>

              <ThemeSwitcher />

              <button type="button" className={styles.ar} onClick={() => setArOpen(true)}>
                A&amp;R PORTAL
              </button>

              {menuButton}
            </div>
          </div>
        )}

        {menuOpen && (
          <div className={styles.mobileMenu} id="mobile-menu" data-variant={theme}>
            <nav aria-label="Mobile primary" className={styles.mobileNav}>
              {nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={styles.mobileLink}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{theme === "phosphor" ? ">" : `${item.index}.`}</span>
                  {item.label}
                  <span className={styles.mobileArrow} aria-hidden="true">
                    {theme === "phosphor" ? ">>" : "+"}
                  </span>
                </Link>
              ))}
            </nav>
            <div className={styles.mobileTheme}>
              <ThemeSwitcher full />
            </div>
            <form action={`${BASE_PATH}/catalogue`} method="get" className={styles.mobileSearch} role="search" onSubmit={onSearch}>
              <label htmlFor="mobile-search" className={styles.mobileLabel}>
                CATALOGUE QUERY
              </label>
              <div className={styles.mobileSearchRow}>
                <input id="mobile-search" name="q" type="search" placeholder="TITLE, ARTIST, CAT NUMBER" />
                <button type="submit" className="btn btn--lime btn--sm" aria-label="Search catalogue">
                  <SearchIcon size={15} />
                </button>
              </div>
            </form>
            <div className={styles.mobileActions}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setMenuOpen(false);
                  setArOpen(true);
                }}
              >
                A&amp;R PORTAL
              </button>
              <Link href="/cart" className={`btn btn--ghost btn--sm`} onClick={() => setMenuOpen(false)}>
                CART [{qty}]
              </Link>
            </div>
          </div>
        )}
      </header>

      <ArPortal open={arOpen} onClose={() => setArOpen(false)} />
    </>
  );
}
