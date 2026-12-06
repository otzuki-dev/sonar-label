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
import type { Release, Track } from "@/lib/data";

export type PlayerTrack = Track & {
  key: string;
  releaseSlug: string;
  releaseTitle: string;
  artist: string;
  artwork: string;
};

type PlayerContextValue = {
  queue: PlayerTrack[];
  index: number;
  current: PlayerTrack | null;
  playing: boolean;
  position: number;
  volume: number;
  open: boolean;
  playRelease: (release: Release, trackNumber?: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  setVolume: (value: number) => void;
  close: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<PlayerTrack[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [volume, setVolumeState] = useState(0.65);
  const [open, setOpen] = useState(false);

  const current = queue[index] ?? null;

  const playRelease = useCallback((release: Release, trackNumber?: number) => {
    const nextQueue: PlayerTrack[] = release.tracks.map((track) => ({
      ...track,
      key: `${release.slug}-${track.n}`,
      releaseSlug: release.slug,
      releaseTitle: release.title,
      artist: release.artist,
      artwork: release.artwork,
    }));
    const start = trackNumber
      ? Math.max(0, nextQueue.findIndex((track) => track.n === trackNumber))
      : 0;
    setQueue(nextQueue);
    setIndex(start);
    setPosition(0);
    setPlaying(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!playing || !current) return;
    const timer = window.setInterval(() => {
      setPosition((value) => value + 0.25);
    }, 250);
    return () => window.clearInterval(timer);
  }, [playing, current]);

  useEffect(() => {
    if (!playing || !current || position < current.seconds) return;
    setIndex((value) => (value + 1) % Math.max(1, queue.length));
    setPosition(0);
  }, [position, playing, current, queue.length]);

  const toggle = useCallback(() => {
    if (!current) return;
    setPlaying((value) => !value);
  }, [current]);

  const next = useCallback(() => {
    if (!queue.length) return;
    setIndex((value) => (value + 1) % queue.length);
    setPosition(0);
  }, [queue.length]);

  const prev = useCallback(() => {
    if (!queue.length) return;
    if (position > 3) {
      setPosition(0);
      return;
    }
    setIndex((value) => (value - 1 + queue.length) % queue.length);
    setPosition(0);
  }, [queue.length, position]);

  const seek = useCallback((seconds: number) => setPosition(seconds), []);

  const setVolume = useCallback((value: number) => {
    setVolumeState(Math.min(1, Math.max(0, value)));
  }, []);

  const close = useCallback(() => {
    setPlaying(false);
    setOpen(false);
    setPosition(0);
  }, []);

  const value = useMemo<PlayerContextValue>(
    () => ({
      queue,
      index,
      current,
      playing,
      position,
      volume,
      open,
      playRelease,
      toggle,
      next,
      prev,
      seek,
      setVolume,
      close,
    }),
    [queue, index, current, playing, position, volume, open, playRelease, toggle, next, prev, seek, setVolume, close],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}

export function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
}
