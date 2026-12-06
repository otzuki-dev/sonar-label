"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { THEME_KEY, THEMES, isTheme, type Theme } from "@/lib/theme";

export { THEMES, THEME_KEY, isTheme };
export type { Theme };

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  announce: (message: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function persist(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
    document.cookie = `${THEME_KEY}=${theme};path=/;max-age=31536000;samesite=lax`;
  } catch {
    /* private mode: theme lasts for this page only */
  }
}

export function ThemeProvider({ children, initialTheme = "acid" }: { children: ReactNode; initialTheme?: Theme }) {
  /* SSR and the first client render use the same value, so hydration never mismatches. */
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [announcement, setAnnouncement] = useState("");

  useLayoutEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (isTheme(current) && current !== theme) {
      setThemeState(current);
    }
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    persist(next);
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement(message);
  }, []);

  const value = useMemo(() => ({ theme, setTheme, announce }), [theme, setTheme, announce]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
