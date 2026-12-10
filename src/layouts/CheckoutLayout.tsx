import { Outlet } from "react-router-dom";
import CheckoutHeader from "../components/CheckoutHeader";
import Footer from "../components/Footer";
import styles from "./CheckoutLayout.module.scss";

export default function CheckoutLayout() {
  return (
    <div className={styles.page}>
      <CheckoutHeader step={2} />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
