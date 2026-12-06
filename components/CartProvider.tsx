"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getRelease, type Format } from "@/lib/data";

export type CartLine = {
  releaseId: string;
  format: Format;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  add: (releaseId: string, format: Format, qty?: number) => void;
  setQty: (releaseId: string, format: Format, qty: number) => void;
  remove: (releaseId: string, format: Format) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sonar-cart-v1";

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.releaseId === "string" &&
    ["vinyl", "digital", "cassette"].includes(String(line.format)) &&
    typeof line.qty === "number" &&
    line.qty > 0 &&
    Boolean(getRelease(line.releaseId))
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(parsed.filter(isValidLine).map((l) => ({ ...l, qty: Math.min(9, Math.round(l.qty)) })));
        }
      }
    } catch {
      /* corrupted storage is treated as an empty cart */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* private mode: cart stays in memory */
    }
  }, [lines, hydrated]);

  const add = useCallback((releaseId: string, format: Format, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.releaseId === releaseId && l.format === format);
      if (existing) {
        return prev.map((l) =>
          l.releaseId === releaseId && l.format === format ? { ...l, qty: Math.min(9, l.qty + qty) } : l,
        );
      }
      return [...prev, { releaseId, format, qty: Math.min(9, qty) }];
    });
  }, []);

  const setQty = useCallback((releaseId: string, format: Format, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.releaseId === releaseId && l.format === format))
        : prev.map((l) =>
            l.releaseId === releaseId && l.format === format ? { ...l, qty: Math.min(9, qty) } : l,
          ),
    );
  }, []);

  const remove = useCallback((releaseId: string, format: Format) => {
    setLines((prev) => prev.filter((l) => !(l.releaseId === releaseId && l.format === format)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => {
      const release = getRelease(line.releaseId);
      return sum + (release ? release.prices[line.format] * line.qty : 0);
    }, 0);
    return { lines, count, subtotal, hydrated, add, setQty, remove, clear };
  }, [lines, hydrated, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
