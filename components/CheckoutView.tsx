"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { FORMAT_LABELS, formatPrice, getRelease, shippingFor } from "@/lib/data";
import { useCart } from "./CartProvider";
import { CheckIcon, ArrowRightIcon } from "./Icons";
import styles from "./CheckoutView.module.css";

type Fields = {
  email: string;
  name: string;
  address: string;
  city: string;
  postal: string;
  country: string;
  card: string;
  expiry: string;
  cvc: string;
};

const initial: Fields = {
  email: "",
  name: "",
  address: "",
  city: "",
  postal: "",
  country: "DE",
  card: "",
  expiry: "",
  cvc: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function CheckoutView() {
  const { lines, subtotal, count, hydrated, clear } = useCart();
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [order, setOrder] = useState<{ ref: string; total: number; email: string; items: number } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  if (!hydrated) {
    return (
      <div className={styles.loading} role="status">
        [ VERIFYING CART MATRIX... ]
      </div>
    );
  }

  if (order) {
    return (
      <div className={styles.confirmation} role="status">
        <div className={styles.confirmHazard} aria-hidden="true" />
        <div className={styles.confirmBody}>
          <span className={styles.confirmIcon} aria-hidden="true">
            <CheckIcon size={26} />
          </span>
          <p className="eyebrow">[ ORDER CONFIRMED // DEMO TRANSACTION ]</p>
          <h2 className={styles.confirmTitle}>TRANSMISSION LOGGED</h2>
          <p className={styles.confirmCopy}>
            Order <strong>{order.ref}</strong> was generated locally in this browser for {order.items} line
            {order.items === 1 ? "" : "s"} totalling <strong>{formatPrice(order.total)}</strong>. A confirmation
            would be sent to {order.email} in a live store. Nothing was charged, nothing was sent, and no order
            will be fulfilled.
          </p>
          <dl className={styles.confirmMeta}>
            <div>
              <dt>ORDER REFERENCE</dt>
              <dd>{order.ref}</dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd className={styles.confirmLime}>DEMO COMPLETE</dd>
            </div>
            <div>
              <dt>PAYMENT</dt>
              <dd>NOT PROCESSED</dd>
            </div>
            <div>
              <dt>CART</dt>
              <dd>CLEARED LOCALLY</dd>
            </div>
          </dl>
          <div className={styles.confirmActions}>
            <Link href="/catalogue" className="btn btn--lime">
              [ BACK TO CATALOGUE ]
            </Link>
            <Link href="/nights" className="btn btn--ghost">
              [ OPEN FESTIVAL RADAR ]
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className={styles.empty}>
        <h2 className={styles.emptyTitle}>CHECKOUT LOCKED // CART EMPTY</h2>
        <p>There are no dispatches to authorise. Add a release from the catalogue first.</p>
        <Link href="/catalogue" className="btn btn--lime">
          [ OPEN CATALOGUE ]
        </Link>
      </div>
    );
  }

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function formatCard(value: string) {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function formatExpiry(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) next.name = "ENTER THE RECIPIENT NAME.";
    if (!EMAIL.test(fields.email.trim())) next.email = "ENTER A VALID EMAIL ADDRESS.";
    if (fields.address.trim().length < 4) next.address = "ENTER A STREET ADDRESS.";
    if (fields.city.trim().length < 2) next.city = "ENTER A CITY.";
    if (!/^[A-Za-z0-9 -]{3,10}$/.test(fields.postal.trim())) next.postal = "ENTER A VALID POSTAL CODE.";
    if (!fields.country) next.country = "SELECT A COUNTRY.";
    const cardDigits = fields.card.replace(/\s/g, "");
    if (!/^\d{16}$/.test(cardDigits)) next.card = "ENTER A 16-DIGIT DEMO CARD NUMBER.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(fields.expiry)) next.expiry = "USE MM/YY.";
    if (!/^\d{3,4}$/.test(fields.cvc)) next.cvc = "3 OR 4 DIGITS.";

    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      element?.focus();
      return;
    }

    const ref = `SNR-${String(Date.now()).slice(-6)}-${count}`;
    setOrder({ ref, total, email: fields.email.trim(), items: lines.length });
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className={styles.layout}>
      <form ref={formRef} className={styles.form} onSubmit={submit} noValidate>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            <span>01</span> CONTACT
          </legend>
          <div className={styles.grid2}>
            <div className="field">
              <label htmlFor="co-name">FULL NAME</label>
              <input
                id="co-name"
                name="name"
                value={fields.name}
                onChange={(event) => update("name", event.target.value)}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "co-name-error" : undefined}
              />
              {errors.name && (
                <p id="co-name-error" className="fieldError">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-email">EMAIL</label>
              <input
                id="co-email"
                name="email"
                type="email"
                value={fields.email}
                onChange={(event) => update("email", event.target.value)}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "co-email-error" : undefined}
              />
              {errors.email && (
                <p id="co-email-error" className="fieldError">
                  {errors.email}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            <span>02</span> SHIPPING
          </legend>
          <div className={styles.grid2}>
            <div className={`field ${styles.span2}`}>
              <label htmlFor="co-address">STREET ADDRESS</label>
              <input
                id="co-address"
                name="address"
                value={fields.address}
                onChange={(event) => update("address", event.target.value)}
                autoComplete="street-address"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "co-address-error" : undefined}
              />
              {errors.address && (
                <p id="co-address-error" className="fieldError">
                  {errors.address}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-city">CITY</label>
              <input
                id="co-city"
                name="city"
                value={fields.city}
                onChange={(event) => update("city", event.target.value)}
                autoComplete="address-level2"
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "co-city-error" : undefined}
              />
              {errors.city && (
                <p id="co-city-error" className="fieldError">
                  {errors.city}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-postal">POSTAL CODE</label>
              <input
                id="co-postal"
                name="postal"
                value={fields.postal}
                onChange={(event) => update("postal", event.target.value)}
                autoComplete="postal-code"
                aria-invalid={Boolean(errors.postal)}
                aria-describedby={errors.postal ? "co-postal-error" : undefined}
              />
              {errors.postal && (
                <p id="co-postal-error" className="fieldError">
                  {errors.postal}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-country">COUNTRY</label>
              <select
                id="co-country"
                name="country"
                value={fields.country}
                onChange={(event) => update("country", event.target.value)}
                autoComplete="country"
              >
                <option value="DE">GERMANY</option>
                <option value="GB">UNITED KINGDOM</option>
                <option value="FR">FRANCE</option>
                <option value="NL">NETHERLANDS</option>
                <option value="JP">JAPAN</option>
                <option value="GE">GEORGIA</option>
              </select>
            </div>
          </div>
          <p className="formNote">
            DEMO: NO ADDRESS IS STORED OR SENT. VINYL ORDERS WOULD SHIP FROM BERLIN IN RIGID MAILERS.
          </p>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            <span>03</span> PAYMENT <span className={styles.legendNote}>// SIMULATED</span>
          </legend>
          <div className={styles.grid2}>
            <div className={`field ${styles.span2}`}>
              <label htmlFor="co-card">CARD NUMBER</label>
              <input
                id="co-card"
                name="card"
                inputMode="numeric"
                value={fields.card}
                onChange={(event) => update("card", formatCard(event.target.value))}
                placeholder="0000 0000 0000 0000"
                autoComplete="cc-number"
                aria-invalid={Boolean(errors.card)}
                aria-describedby={errors.card ? "co-card-error" : "co-card-note"}
              />
              {errors.card && (
                <p id="co-card-error" className="fieldError">
                  {errors.card}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-expiry">EXPIRY</label>
              <input
                id="co-expiry"
                name="expiry"
                inputMode="numeric"
                value={fields.expiry}
                onChange={(event) => update("expiry", formatExpiry(event.target.value))}
                placeholder="MM/YY"
                autoComplete="cc-exp"
                aria-invalid={Boolean(errors.expiry)}
                aria-describedby={errors.expiry ? "co-expiry-error" : undefined}
              />
              {errors.expiry && (
                <p id="co-expiry-error" className="fieldError">
                  {errors.expiry}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="co-cvc">CVC</label>
              <input
                id="co-cvc"
                name="cvc"
                inputMode="numeric"
                value={fields.cvc}
                onChange={(event) => update("cvc", event.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="000"
                autoComplete="cc-csc"
                aria-invalid={Boolean(errors.cvc)}
                aria-describedby={errors.cvc ? "co-cvc-error" : undefined}
              />
              {errors.cvc && (
                <p id="co-cvc-error" className="fieldError">
                  {errors.cvc}
                </p>
              )}
            </div>
          </div>
          <p id="co-card-note" className="formNote">
            NO PAYMENT PROCESSOR IS CONNECTED. USE ANY 16 DIGITS; NOTHING IS AUTHORISED, CHARGED OR STORED.
          </p>
        </fieldset>

        <div className={styles.submitRow}>
          <button type="submit" className="btn btn--lime">
            CONFIRM DEMO ORDER — {formatPrice(total)} <ArrowRightIcon size={15} />
          </button>
          <Link href="/cart" className="textBtn">
            ← RETURN TO CART
          </Link>
        </div>
      </form>

      <aside className={styles.summary} aria-labelledby="checkout-summary-title">
        <div className={styles.summaryHead}>
          <h2 id="checkout-summary-title" className={styles.summaryTitle}>
            DISPATCH MANIFEST
          </h2>
          <span className={styles.summaryMeta}>{String(count).padStart(2, "0")} UNITS</span>
        </div>
        <ul className={styles.summaryList}>
          {lines.map((line) => {
            const release = getRelease(line.releaseId);
            if (!release) return null;
            return (
              <li key={`${line.releaseId}-${line.format}`}>
                <span className={styles.miniArt}>
                  <img src={release.artwork} alt="" width={40} height={40} />
                </span>
                <span className={styles.summaryItem}>
                  <span className={styles.summaryName}>{release.title}</span>
                  <span className={styles.summarySub}>
                    {FORMAT_LABELS[line.format]} × {line.qty} // {release.cat}
                  </span>
                </span>
                <span className={styles.summaryPrice}>{formatPrice(release.prices[line.format] * line.qty)}</span>
              </li>
            );
          })}
        </ul>
        <dl className={styles.totals}>
          <div>
            <dt>SUBTOTAL</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div>
            <dt>SHIPPING</dt>
            <dd>{shipping === 0 ? "FREE" : formatPrice(shipping)}</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>TOTAL</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <p className={styles.summaryNote}>
          DEMO CHECKOUT // NO PAYMENT PROCESSOR // NO ORDER FULFILMENT // CART CLEARS LOCALLY ON CONFIRMATION.
        </p>
      </aside>
    </div>
  );
}
