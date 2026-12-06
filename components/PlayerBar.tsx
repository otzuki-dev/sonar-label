"use client";

import Link from "next/link";
import { useEffect } from "react";
import { formatTime, usePlayer } from "./PlayerProvider";
import { CloseIcon, NextIcon, PauseIcon, PlayIcon, PrevIcon, VolumeIcon } from "./Icons";
import styles from "./PlayerBar.module.css";

const bars = [38, 62, 45, 78, 54, 92, 66, 40, 84, 58, 72, 48, 88, 60, 36, 76, 52, 68, 44, 80, 56, 70, 42, 90];

export default function PlayerBar() {
  const { current, playing, position, volume, index, queue, open, toggle, next, prev, seek, setVolume, close } =
    usePlayer();

  useEffect(() => {
    document.body.classList.toggle("player-open", open);
    return () => document.body.classList.remove("player-open");
  }, [open]);

  if (!open || !current) return null;

  return (
    <section className={styles.bar} aria-label="Simulated playback player">
      <p className="sr-only" aria-live="polite">
        {playing ? "Playing" : "Paused"}: {current.title} by {current.artist}, track {index + 1} of {queue.length}
      </p>
      <div className={styles.inner}>
        <div className={styles.artWrap}>
          <img src={current.artwork} alt={`${current.releaseTitle} artwork`} width={48} height={48} />
          <span className={`${styles.state} ${playing ? styles.stateOn : ""}`} aria-live="polite">
            {playing ? "PLAYING" : "PAUSED"}
          </span>
        </div>

        <div className={styles.meta}>
          <Link href={`/catalogue/${current.releaseSlug}`} className={styles.title}>
            {current.title}
          </Link>
          <span className={styles.artist}>
            {current.artist} // {current.releaseTitle}
          </span>
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.iconBtn} onClick={prev} aria-label="Previous track">
            <PrevIcon size={15} />
          </button>
          <button
            type="button"
            className={styles.playBtn}
            onClick={toggle}
            aria-label={playing ? "Pause simulated playback" : "Play simulated playback"}
            aria-pressed={playing}
          >
            {playing ? <PauseIcon size={17} /> : <PlayIcon size={17} />}
          </button>
          <button type="button" className={styles.iconBtn} onClick={next} aria-label="Next track">
            <NextIcon size={15} />
          </button>
        </div>

        <div className={styles.progress}>
          <span className={styles.time}>{formatTime(position)}</span>
          <label htmlFor="player-seek" className="sr-only">
            Seek within {current.title}
          </label>
          <input
            id="player-seek"
            type="range"
            min={0}
            max={current.seconds}
            step={1}
            value={Math.min(position, current.seconds)}
            onChange={(event) => seek(Number(event.target.value))}
            className={styles.range}
          />
          <span className={styles.time}>{formatTime(current.seconds)}</span>
          <span className={styles.queueCount}>
            {String(index + 1).padStart(2, "0")}/{String(queue.length).padStart(2, "0")}
          </span>
        </div>

        <div className={styles.visualizer} aria-hidden="true">
          {bars.map((height, i) => (
            <span
              key={i}
              style={{
                height: `${height}%`,
                animationDelay: `${(i % 7) * -0.13}s`,
                animationPlayState: playing ? "running" : "paused",
              }}
            />
          ))}
        </div>

        <div className={styles.volume}>
          <VolumeIcon size={14} />
          <label htmlFor="player-volume" className="sr-only">
            Player volume
          </label>
          <input
            id="player-volume"
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            className={styles.range}
          />
        </div>

        <span className={styles.bpm}>{current.bpm} BPM</span>

        <button type="button" className={styles.close} onClick={close} aria-label="Close player and stop playback">
          <CloseIcon size={16} />
        </button>
      </div>
      <div className={styles.disclaimer}>
        <span className={styles.disclaimerDot} aria-hidden="true" />
        SIMULATED PLAYBACK — NO AUDIO STREAM // TIMER-DRIVEN PREVIEW, SILENT BY DESIGN
      </div>
    </section>
  );
}
