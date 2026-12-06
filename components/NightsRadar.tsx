"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { formatPrice, nightStatusLabel, nights, type Night } from "@/lib/data";
import { ArrowRightIcon, TicketIcon } from "./Icons";
import type { Theme } from "./ThemeProvider";
import styles from "./NightsRadar.module.css";
import phosphor from "./themes/phosphor.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Filter = "all" | "available" | "low" | "soldout";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "ALL TRANSMISSIONS" },
  { key: "available", label: "AVAILABLE" },
  { key: "low", label: "LOW STOCK" },
  { key: "soldout", label: "SOLD OUT" },
];

function NightRow({ event, variant }: { event: Night; variant: Theme }) {
  const [form, setForm] = useState<"ticket" | "waitlist" | null>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [ref, setRef] = useState<string | null>(null);

  const soldOut = event.status === "soldout";
  const fill = Math.min(100, Math.round((event.sold / event.capacity) * 100));
  const statusClass =
    event.status === "low" ? styles.statusLow : event.status === "soldout" ? styles.statusSold : styles.statusOk;

  function submit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("ENTER A VALID EMAIL ADDRESS.");
      return;
    }
    setError("");
    const city = event.city.slice(0, 3).toUpperCase();
    setRef(`SNR-${city}-${String(Math.floor(1000 + Math.random() * 9000))}`);
  }

  function toggleForm(kind: "ticket" | "waitlist") {
    setForm((current) => (current === kind ? null : kind));
    setRef(null);
    setError("");
  }

  const formBody = (
    <>
      {ref ? (
        <div className="successBox" role="status">
          <strong>{form === "waitlist" ? "WAITLIST LOGGED" : "PASS REQUEST LOGGED"}</strong>
          REF: {ref} // {event.city} //{" "}
          {form === "waitlist"
            ? "RETURNED PASSES ARE RELEASED IN ORDER OF RECEIPT. This demo stores nothing and sends no email."
            : "NOTHING WAS CHARGED. This is a demo ticket desk — no payment, no ticket is issued."}
        </div>
      ) : (
        <form className={styles.form} onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor={`email-${event.id}`}>
              {form === "waitlist" ? "WAITLIST EMAIL" : "PASS REQUEST EMAIL"}
            </label>
            <input
              id={`email-${event.id}`}
              type="email"
              value={email}
              onChange={(inputEvent) => setEmail(inputEvent.target.value)}
              placeholder="you@domain.com"
              autoComplete="email"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `error-${event.id}` : undefined}
              required
            />
          </div>
          <button type="submit" className={`btn btn--sm ${form === "waitlist" ? "btn--ghost" : "btn--lime"}`}>
            [ LOG REQUEST ]
          </button>
          <span className="formNote">
            {form === "waitlist" ? "NO PAYMENT. NO GUARANTEED ENTRY." : "NO PAYMENT TAKEN IN THIS DEMO."}
          </span>
        </form>
      )}
      {error && (
        <p id={`error-${event.id}`} className="fieldError" role="alert">
          {error}
        </p>
      )}
    </>
  );

  if (variant === "phosphor") {
    const tag = soldOut ? "[SOLD OUT]" : event.status === "low" ? "[T-06]" : "[T-24]";
    const tagClass = soldOut ? phosphor.tagDanger : event.status === "low" ? phosphor.tagWarn : phosphor.tagOk;
    return (
      <article className={`${phosphor.nightRow} ${soldOut ? phosphor.nightSold : ""}`}>
        <div className={phosphor.nightDate}>
          <span className={phosphor.nightMonth}>
            {event.month} {event.year}
          </span>
          <span className={phosphor.nightDay}>{event.day}</span>
        </div>
        <div className={phosphor.nightMain}>
          <h3 className={phosphor.nightTitle}>{event.title}</h3>
          <p className={phosphor.nightMeta}>
            {event.venue} · {event.address} · {event.time}
            <br />
            <span className={phosphor.nightLineup}>LINEUP: {event.lineup}</span>
          </p>
        </div>
        <div className={phosphor.nightSide}>
          <span className={`${phosphor.tag} ${tagClass}`}>{tag}</span>
          <span className={phosphor.nightCap}>
            {String(event.sold).padStart(4, "0")}/{event.capacity} [{fill}%]
          </span>
          <span className={phosphor.nightCap}>
            {soldOut ? "WAITLIST" : `${formatPrice(event.price)} +FEE`}
          </span>
          <div className={phosphor.nightActions}>
            {soldOut ? (
              <button
                type="button"
                className={phosphor.smallBtn}
                onClick={() => toggleForm("waitlist")}
                aria-expanded={form === "waitlist"}
              >
                [WAITLIST]
              </button>
            ) : (
              <button
                type="button"
                className={phosphor.smallBtn}
                onClick={() => toggleForm("ticket")}
                aria-expanded={form === "ticket"}
              >
                [GET PASS]
              </button>
            )}
          </div>
        </div>
        {form && <div className={phosphor.nightForm}>{formBody}</div>}
      </article>
    );
  }

  return (
    <article className={`${styles.row} ${soldOut ? styles.rowSold : ""}`}>
      <div className={`${styles.dateBlock} ${statusClass}`}>
        <span className={styles.month}>
          {event.month} {event.year}
        </span>
        <span className={styles.day}>{event.day}</span>
        <span className={styles.time}>{event.time.split(" — ")[0]}</span>
      </div>

      <div className={styles.main}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{event.title}</h3>
          <span className={`chip ${styles.tag}`}>{event.tag}</span>
          <span className={`chip ${statusClass}`}>{nightStatusLabel(event.status)}</span>
        </div>
        <p className={styles.meta}>
          <span>{event.venue}</span> <span className={styles.metaDot}>•</span> {event.address}{" "}
          <span className={styles.metaDot}>•</span> {event.time} <span className={styles.metaDot}>•</span>{" "}
          {event.description}
        </p>
        <p className={styles.lineup}>ARTISTS: {event.lineup}</p>
        <div className={styles.capacity}>
          <div
            className={styles.capacityTrack}
            role="img"
            aria-label={`${fill} percent of capacity allocated, ${event.sold} of ${event.capacity} passes`}
          >
            <span className={statusClass} style={{ width: `${fill}%` }} />
          </div>
          <span className={styles.capacityText}>
            {String(event.sold).padStart(4, "0")} / {event.capacity} ALLOCATED [{fill}%]
          </span>
        </div>
      </div>

      <div className={styles.side}>
        <div className={styles.priceBlock}>
          <span className={statusClass}>
            {soldOut ? "[SOLD OUT]" : event.status === "low" ? "[LOW TICKETS]" : "[AVAILABLE]"}
          </span>
          <span className={styles.price}>
            {soldOut ? "WAITLIST ACTIVE" : `${formatPrice(event.price)} + BOOKING`}
          </span>
        </div>

        {soldOut ? (
          <div className={styles.ctaGroup}>
            <button type="button" className="btn btn--ghost btn--sm" disabled>
              SOLD OUT
            </button>
            <button
              type="button"
              className={styles.waitlistBtn}
              onClick={() => toggleForm("waitlist")}
              aria-expanded={form === "waitlist"}
            >
              [ JOIN WAITLIST ]
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`btn btn--sm ${event.status === "low" ? "btn--lime" : "btn--cyan"}`}
            onClick={() => toggleForm("ticket")}
            aria-expanded={form === "ticket"}
          >
            {event.status === "low" ? "LOW TICKETS — GET PASS" : "GET PASS"} <TicketIcon size={14} />
          </button>
        )}
      </div>

      {form && <div className={styles.panel}>{formBody}</div>}
    </article>
  );
}

export default function NightsRadar({
  limit,
  withFilters = false,
  showAllLink = false,
  variant = "acid",
}: {
  limit?: number;
  withFilters?: boolean;
  showAllLink?: boolean;
  variant?: Theme;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const list = useMemo(() => {
    const scoped = typeof limit === "number" ? nights.slice(0, limit) : nights;
    return filter === "all" ? scoped : scoped.filter((event) => event.status === filter);
  }, [filter, limit]);

  const countFor = (key: Filter) =>
    String(nights.filter((event) => key === "all" || event.status === key).length).padStart(2, "0");

  const filterClass = variant === "phosphor" ? phosphor.filterBtn : "";
  const filterRowClass = variant === "phosphor" ? phosphor.filters : styles.filters;

  return (
    <div>
      {withFilters && (
        <div className={filterRowClass} role="group" aria-label="Filter transmissions by availability">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              className={filterClass || styles.filterBtn}
              onClick={() => setFilter(item.key)}
              aria-pressed={filter === item.key}
            >
              {variant === "phosphor" ? item.label : `${item.label} [${countFor(item.key)}]`}
            </button>
          ))}
        </div>
      )}

      <div
        className={variant === "phosphor" ? phosphor.nightList : styles.list}
        aria-live="polite"
      >
        {list.map((event) => (
          <NightRow key={event.id} event={event} variant={variant} />
        ))}
        {list.length === 0 && (
          <p className={styles.empty}>
            NO TRANSMISSIONS IN THIS STATE.{" "}
            <button type="button" onClick={() => setFilter("all")}>
              [ RESET ]
            </button>
          </p>
        )}
      </div>

      {showAllLink && (
        <div
          className={
            variant === "phosphor" ? phosphor.more : styles.more
          }
        >
          <Link href="/nights" className="textBtn">
            VIEW FULL FESTIVAL RADAR [06] <ArrowRightIcon size={14} />
          </Link>
          <span className={styles.moreNote}>SYNCHRONIZED MULTI-POINT CONCERTS // 2027—2028</span>
        </div>
      )}
    </div>
  );
}
