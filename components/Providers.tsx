"use client";

import type { ReactNode } from "react";
import type { Theme } from "@/lib/theme";
import { CartProvider } from "./CartProvider";
import { PlayerProvider } from "./PlayerProvider";
import { ThemeProvider } from "./ThemeProvider";

export default function Providers({ children, initialTheme }: { children: ReactNode; initialTheme?: Theme }) {
  return (
    <ThemeProvider initialTheme={initialTheme}>
      <CartProvider>
        <PlayerProvider>{children}</PlayerProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
