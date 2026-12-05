import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import MainHeader from "../components/MainHeader";
import styles from "./MainLayout.module.scss";

export default function MainLayout() {
  return (
    <div className={styles.page}>
      <MainHeader sticky />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
