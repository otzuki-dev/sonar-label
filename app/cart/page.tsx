import type { Metadata } from "next";
import CartView from "@/components/CartView";
import PageIntro from "@/components/PageIntro";
import styles from "./cart.module.css";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your SONAR cart matrix: formats, quantities, shipping threshold and secure demo checkout.",
};

export default function CartPage() {
  return (
    <>
      <PageIntro
        kicker="[ CART // LOCAL MATRIX ]"
        title={
          <>
            CART <span className={styles.accent}>MATRIX</span>
          </>
        }
        lede="Formats are locked per line. Quantities are capped at nine per format. The cart persists in this browser via localStorage; nothing is transmitted to a server."
        meta={
          <div className={styles.meta}>
            <span className={styles.metaLive}>
              <span className="dot" aria-hidden="true" /> CART STATE: LOCAL
            </span>
            <span>FREE SHIPPING AT €60.00</span>
          </div>
        }
      />
      <section className="section">
        <div className="wrap">
          <CartView />
        </div>
      </section>
    </>
  );
}
