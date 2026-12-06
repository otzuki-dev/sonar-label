"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "./Icons";
import type { Theme } from "./ThemeProvider";
import styles from "./Newsletter.module.css";
import phosphor from "./themes/phosphor.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NewsletterDispatch({ variant = "acid" }: { variant?: Theme }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("ENTER A VALID TRANSMISSION EMAIL.");
      return;
    }
    setError("");
    setSent(true);
  }

  const body = sent ? (
    <div className="successBox" role="status">
      <strong>TRANSMISSION LOGGED</strong>
      FREQUENCY {email.trim().toUpperCase()} ADDED TO THE DISPATCH QUEUE. This demo has no backend: nothing was
      stored, and no email will be sent.
      <div className={styles.successActions}>
        <button
          type="button"
          className="textBtn"
          onClick={() => {
            setSent(false);
            setEmail("");
          }}
        >
          [ REGISTER ANOTHER ]
        </button>
      </div>
    </div>
  ) : (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor={`dispatch-email-${variant}`}>TRANSMISSION EMAIL</label>
        <input
          id={`dispatch-email-${variant}`}
          type="email"
          name="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="ENTER TRANSMISSION EMAIL..."
          autoComplete="email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `dispatch-error-${variant}` : `dispatch-note-${variant}`}
          required
        />
      </div>
      {error && (
        <p id={`dispatch-error-${variant}`} className="fieldError" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className={variant === "phosphor" ? phosphor.action : "btn btn--lime"}
      >
        [ TRANSMIT ] <ArrowRightIcon size={14} />
      </button>
      <p id={`dispatch-note-${variant}`} className="formNote">
        NO SPAM. NO BACKEND. NOTHING IS STORED OR SENT FROM THIS DEMO.
      </p>
    </form>
  );

  if (variant === "phosphor") {
    return (
      <section className={phosphor.dispatch} id="dispatch" aria-labelledby="dispatch-title">
        <div className="wrap">
          <div className={phosphor.dispatchBox}>
            <p className={phosphor.secKicker}>[ SUBSCRIBE DISPATCH NETWORK ]</p>
            <h2 id="dispatch-title" className={phosphor.dispatchTitle}>
              DIRECT DUBPLATES &amp; STEMS_DISPATCH
            </h2>
            <p className={phosphor.dispatchCopy}>
              RECEIVE PRIVATE UNRELEASED WAV DUBPLATES, 24-BIT MULTITRACK STEMS AND SECRET LOCATION ACCESS
              CODES BEFORE PUBLIC ANNOUNCEMENT. ONE TRANSMISSION PER MONTH, NO ALGORITHM.
            </p>
            <div className={phosphor.dispatchForm}>{body}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`section section--deep ${styles.section}`} id="dispatch" aria-labelledby="dispatch-title">
      <div className="wrap">
        <div className={styles.panel}>
          <div className={styles.hazard} aria-hidden="true" />
          <div className={styles.inner}>
            <div className={styles.copyCol}>
              <p className="eyebrow">[ SUBSCRIBE DISPATCH NETWORK ]</p>
              <h2 id="dispatch-title" className={styles.title}>
                DIRECT DUBPLATES &amp; STEMS DISPATCH
              </h2>
              <p className={styles.copy}>
                Receive private unreleased WAV dubplates, 24-bit multitrack stems and secret location access codes
                before public announcements. One transmission per month, no algorithm.
              </p>
              <p className={styles.meta}>ENCRYPTED LIST // 24-BIT ATTACHMENTS // UNSUBSCRIBE IN ONE CLICK</p>
            </div>

            <div className={styles.formCol}>{body}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
