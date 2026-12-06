import styles from "./Ticker.module.css";

const items = [
  { text: "SONAR ANNOUNCE — LIVE RADAR STREAM ACTIVATED", tone: "live" },
  { text: "TRANSMISSION FREQ: 24Hz — 192kHz // BITRATE: 24-BIT MASTER AUDIO" },
  { text: "SYSTEM NODE: BERLIN KRAFTWERK CENTRAL [52.5200° N, 13.4050° E]" },
  { text: "STATUS: LATENCY 1.2ms // PACKET LOSS: 0.00%", tone: "cyan" },
  { text: "ARCHIVE DISPATCH: SNR-089 CYBERNETIC HYDRAULICS ACTIVE" },
  { text: "NEXT TRANSMISSION: BERLIN 24 JUL 2027 — LOW TICKETS", tone: "warn" },
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className={styles.group} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item.text} className={`${styles.item} ${item.tone ? styles[item.tone] : ""}`}>
          {item.tone === "live" && <span className="dot" aria-hidden="true" />}
          {item.text}
        </span>
      ))}
    </span>
  );
}

export default function Ticker() {
  return (
    <aside className={styles.bar} aria-label="Sonar live transmission ticker">
      <div className={styles.track}>
        <Group />
        <Group hidden />
      </div>
    </aside>
  );
}
