import type { Metadata } from "next";
import CheckoutView from "@/components/CheckoutView";
import PageIntro from "@/components/PageIntro";
import styles from "./checkout.module.css";

export const metadata: Metadata = {
  title: "Secure Checkout",
  description: "SONAR demo checkout: validated contact, shipping and simulated payment fields ending in a local order confirmation.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageIntro
        kicker="[ CHECKOUT // LOCAL TRANSACTION ]"
        title={
          <>
            SECURE <span className={styles.accent}>CHECKOUT</span>
          </>
        }
        lede="Three steps: contact, shipping, payment. Every field is validated. No payment processor is connected and no address leaves this browser — the confirmation is generated locally."
        meta={
          <div className={styles.steps}>
            <span>01 CONTACT</span>
            <span>02 SHIPPING</span>
            <span>03 PAYMENT</span>
            <span className={styles.sim}>SIMULATED TRANSACTION</span>
          </div>
        }
      />
      <section className="section">
        <div className="wrap">
          <CheckoutView />
        </div>
      </section>
    </>
  );
}
