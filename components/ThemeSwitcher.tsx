"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { THEMES, useTheme, type Theme } from "./ThemeProvider";
import styles from "./ThemeSwitcher.module.css";

export default function ThemeSwitcher({ full = false }: { full?: boolean }) {
  const { theme, setTheme, announce } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listId = useId();

  const current = THEMES.find((item) => item.id === theme) ?? THEMES[0];

  useEffect(() => {
    if (!open) return;
    optionRefs.current[active]?.focus();
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function openMenu() {
    setActive(Math.max(0, THEMES.findIndex((item) => item.id === theme)));
    setOpen(true);
  }

  function closeMenu(returnFocus = true) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }

  function choose(next: Theme) {
    setTheme(next);
    const picked = THEMES.find((item) => item.id === next);
    announce(`Theme set to ${picked?.name ?? next}.`);
    closeMenu(false);
    /* Selecting can swap the whole header variant, so refocus the trigger after the new one mounts. */
    window.setTimeout(() => {
      const triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-trigger]"));
      triggers.find((node) => node.offsetParent !== null)?.focus();
    }, 60);
  }

  function onTriggerKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMenu();
    }
  }

  function onListKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + THEMES.length) % THEMES.length);
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : THEMES.length - 1);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(THEMES[active].id);
    }
  }

  return (
    <div className={`${styles.wrap} ${full ? styles.wrapFull : ""}`} ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        data-theme-trigger
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Theme: ${current.name}. Change theme`}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={onTriggerKey}
      >
        <span className={styles.full}>
          THEME <span aria-hidden="true">//</span> {current.name}
        </span>
        <span className={styles.short}>
          THM<span aria-hidden="true">//</span>
          {current.short}
        </span>
        <span className={styles.caret} aria-hidden="true">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div
          id={listId}
          className={styles.pop}
          role="listbox"
          aria-label="Theme"
          onKeyDown={onListKey}
        >
          <p className={styles.popHead}>
            SELECT SKIN <span aria-hidden="true">[{String(THEMES.length).padStart(2, "0")}]</span>
          </p>
          {THEMES.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="option"
              aria-selected={item.id === theme}
              tabIndex={-1}
              className={styles.option}
              data-active={index === active || undefined}
              onMouseEnter={() => setActive(index)}
              onClick={() => choose(item.id)}
            >
              <span className={styles.swatch} data-t={item.id} aria-hidden="true" />
              <span className={styles.optMain}>
                <span className={styles.optName}>{item.name}</span>
                <span className={styles.optDesc}>{item.descriptor}</span>
              </span>
              <span className={styles.check} aria-hidden="true">
                {item.id === theme ? "[X]" : ""}
              </span>
            </button>
          ))}
          <p className={styles.hint} aria-hidden="true">
            ↑↓ MOVE // ENTER SELECT // ESC CLOSE
          </p>
        </div>
      )}
    </div>
  );
}
