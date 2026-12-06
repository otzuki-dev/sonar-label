"use client";

import { useEffect, useState } from "react";
import styles from "./LiveHud.module.css";

export default function LiveHud({ className = "" }: { className?: string }) {
  const [clock, setClock] = useState("--:--:--");
  const [fps, setFps] = useState("60.0");

  useEffect(() => {
    function tick() {
      const now = new Date();
      setClock(
        [now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()]
          .map((unit) => String(unit).padStart(2, "0"))
          .join(":"),
      );
    }
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setFps((60 + (Math.random() - 0.5) * 1.2).toFixed(1));
    }, 900);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={`${styles.hud} ${className}`} aria-label="Live broadcast clock">
      <span className={styles.live}>
        <span className="dot dot--live" aria-hidden="true" />
        LIVE
      </span>
      <span className={styles.sep} aria-hidden="true">
        /
      </span>
      <span className={styles.readout}>
        CLOCK <time dateTime={clock}>{clock}</time> UTC
      </span>
      <span className={styles.sep} aria-hidden="true">
        /
      </span>
      <span className={styles.readout}>{fps} FPS</span>
    </span>
  );
}
