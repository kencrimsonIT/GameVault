import { Outlet, useLocation } from "react-router-dom";
import CheckoutHeader from "../components/CheckoutHeader";
import Footer from "../components/Footer";
import styles from "./CheckoutLayout.module.scss";

export default function CheckoutLayout() {
  const { pathname } = useLocation();
  const step = pathname.startsWith("/checkout/success") ? 3 : 2;

  return (
    <div className={styles.page}>
      <CheckoutHeader step={step} />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
