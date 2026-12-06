export const THEMES = [
  { id: "acid", name: "ACID", short: "ACD", descriptor: "HUD bands / brutalist grid" },
  { id: "phosphor", name: "PHOSPHOR", short: "PHO", descriptor: "CRT terminal / monospace" },
] as const;

export type Theme = (typeof THEMES)[number]["id"];
export const THEME_KEY = "sonar-theme";

export function isTheme(value: unknown): value is Theme {
  return THEMES.some((item) => item.id === value);
}
