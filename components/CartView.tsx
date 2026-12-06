"use client";

import Link from "next/link";
import { getRelease, FORMAT_LABELS, formatPrice, shippingFor, FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { useCart } from "./CartProvider";
import { CloseIcon, MinusIcon, PlusIcon, ArrowRightIcon } from "./Icons";
import styles from "./CartView.module.css";

export default function CartView() {
  const { lines, subtotal, hydrated, count, setQty, remove } = useCart();

  if (!hydrated) {
    return (
      <div className={styles.loading} role="status">
        [ READING CART MATRIX... ]
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyMark} aria-hidden="true">
          <span>[ 00 ]</span>
        </div>
        <div className={styles.emptyCopy}>
          <h2 className={styles.emptyTitle}>CART MATRIX EMPTY</h2>
          <p>
            No dispatches selected. The archive is open. Add a release, choose a format, and the cart will carry
            it across the catalogue.
          </p>
          <div className={styles.emptyActions}>
            <Link href="/catalogue" className="btn btn--lime">
              [ OPEN CATALOGUE ]
            </Link>
            <Link href="/catalogue/cybernetic-hydraulics" className="btn btn--ghost">
              [ VIEW SNR-089 ]
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  return (
    <div className={styles.layout}>
      <div className={styles.items}>
        <div className={styles.itemsHead}>
          <h2 className={styles.itemsTitle}>LINE ITEMS // {String(count).padStart(2, "0")}</h2>
          <span className={styles.itemsMeta}>FORMAT-LOCKED // PRICES IN EUR</span>
        </div>

        <ul className={styles.list}>
          {lines.map((line) => {
            const release = getRelease(line.releaseId);
            if (!release) return null;
            const unit = release.prices[line.format];
            return (
              <li key={`${line.releaseId}-${line.format}`} className={styles.item}>
                <Link href={`/catalogue/${release.slug}`} className={styles.artLink}>
                  <img
                    src={release.artwork}
                    alt={`${release.title} artwork`}
                    width={96}
                    height={96}
                    className={styles.art}
                  />
                </Link>

                <div className={styles.itemMain}>
                  <div className={styles.itemTop}>
                    <div>
                      <Link href={`/catalogue/${release.slug}`} className={styles.itemTitle}>
                        {release.title}
                      </Link>
                      <p className={styles.itemArtist}>{release.artist}</p>
                    </div>
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => remove(line.releaseId, line.format)}
                      aria-label={`Remove ${release.title} ${FORMAT_LABELS[line.format]} from cart`}
                    >
                      <CloseIcon size={14} />
                    </button>
                  </div>

                  <div className={styles.itemMeta}>
                    <span className={styles.formatChip}>{FORMAT_LABELS[line.format]}</span>
                    <span>{release.cat}</span>
                    <span>{unit === undefined ? "" : `${formatPrice(unit)} / UNIT`}</span>
                    {line.format === "digital" ? <span className={styles.instant}>INSTANT DOWNLOAD</span> : <span>SHIPS FROM BERLIN</span>}
                  </div>

                  <div className={styles.itemBottom}>
                    <div className={styles.qty}>
                      <span className={styles.qtyLabel} id={`qty-${release.slug}-${line.format}`}>
                        QTY
                      </span>
                      <div className={styles.stepper} role="group" aria-labelledby={`qty-${release.slug}-${line.format}`}>
                        <button
                          type="button"
                          onClick={() => setQty(line.releaseId, line.format, line.qty - 1)}
                          aria-label={`Decrease quantity of ${release.title}`}
                        >
                          <MinusIcon size={12} />
                        </button>
                        <span aria-live="polite">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.releaseId, line.format, line.qty + 1)}
                          disabled={line.qty >= 9}
                          aria-label={`Increase quantity of ${release.title}`}
                        >
                          <PlusIcon size={12} />
                        </button>
                      </div>
                    </div>
                    <span className={styles.lineTotal}>{formatPrice(unit * line.qty)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.continueRow}>
          <Link href="/catalogue" className={styles.continue}>
            ← CONTINUE BROWSING
          </Link>
          <span className={styles.taxNote}>ALL PRICES INCL. VAT // SHIPPING CALCULATED AT CHECKOUT</span>
        </div>
      </div>

      <aside className={styles.summary} aria-labelledby="summary-title">
        <div className={styles.summaryHead}>
          <h2 id="summary-title" className={styles.summaryTitle}>
            ORDER SUMMARY
          </h2>
          <span className={styles.summaryMeta}>SNR // CART</span>
        </div>

        <dl className={styles.totals}>
          <div>
            <dt>SUBTOTAL</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div>
            <dt>SHIPPING</dt>
            <dd>{shipping === 0 ? "FREE" : formatPrice(shipping)}</dd>
          </div>
          <div>
            <dt>ESTIMATED VAT</dt>
            <dd className={styles.muted}>INCLUDED</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>TOTAL</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>

        <div className={styles.shipBar}>
          <div className={styles.shipTrack}>
            <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }} />
          </div>
          <p>
            {subtotal >= FREE_SHIPPING_THRESHOLD
              ? "FREE SHIPPING UNLOCKED — THRESHOLD MET."
              : `ADD ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} FOR FREE SHIPPING.`}
          </p>
        </div>

        <Link href="/checkout" className={`btn btn--lime ${styles.checkout}`}>
          PROCEED TO SECURE CHECKOUT <ArrowRightIcon size={15} />
        </Link>
        <p className={styles.summaryNote}>
          DEMO CHECKOUT. NO CARD IS CHARGED, NO ORDER IS FULFILLED, NOTHING LEAVES THIS BROWSER EXCEPT THE
          LOCALSTORAGE CART.
        </p>

        <ul className={styles.assurance}>
          <li>24-BIT MASTERS // VERIFIED CHECKSUMS</li>
          <li>VINYL SHIPPED IN RIGID MAILERS</li>
          <li>DEMO CART PERSISTS ON THIS DEVICE</li>
        </ul>
      </aside>
    </div>
  );
}
