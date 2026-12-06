"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CloseIcon, ArrowRightIcon } from "./Icons";
import styles from "./ArPortal.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ArPortal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [ref, setRef] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      if (open) onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [open, onClose]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("ENTER A VALID RETURN ADDRESS.");
      return;
    }
    if (!/^https?:\/\/\S+\.\S+/.test(link.trim())) {
      setError("DEMO LINK MUST START WITH HTTP:// OR HTTPS://.");
      return;
    }
    setError("");
    setRef(`SNR-AR-${String(Math.floor(1000 + Math.random() * 9000))}`);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="ar-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={`${styles.hazard} hazard`} aria-hidden="true" />
        <div className={styles.head}>
          <div>
            <p className={`eyebrow ${styles.kicker}`}>[ A&amp;R // DEMO INTAKE ]</p>
            <h2 id="ar-title" className={styles.title}>
              A&amp;R PORTAL
            </h2>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close A&R portal">
            <CloseIcon size={18} />
          </button>
        </div>

        {ref ? (
          <div className={styles.success} role="status">
            <div className="successBox">
              <strong>DEMO QUEUE LOGGED</strong>
              REF: {ref} // NOTHING WAS UPLOADED. This is a catalogue demo; no audio files are transmitted or
              stored. The A&amp;R desk reads links only.
            </div>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              CLOSE PORTAL
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit} noValidate>
            <p className={styles.note}>
              Two fields. No upload, no account. Paste a streaming or drive link the desk can open without
              permission. Response window: 14 working days.
            </p>
            <div className="field">
              <label htmlFor="ar-email">RETURN EMAIL</label>
              <input
                id="ar-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error && !EMAIL.test(email.trim()))}
                aria-describedby={error ? "ar-error" : undefined}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="ar-link">DEMO LINK</label>
              <input
                id="ar-link"
                name="link"
                type="url"
                placeholder="https://"
                value={link}
                onChange={(event) => setLink(event.target.value)}
                aria-invalid={Boolean(error && EMAIL.test(email.trim()))}
                aria-describedby={error ? "ar-error" : undefined}
                required
              />
            </div>
            {error && (
              <p id="ar-error" className="fieldError" role="alert">
                {error}
              </p>
            )}
            <div className={styles.actions}>
              <button type="submit" className="btn btn--lime">
                [ LOG DEMO ] <ArrowRightIcon size={14} />
              </button>
              <span className="formNote">NO PAYMENT. NO UPLOAD. NO GUARANTEE.</span>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
