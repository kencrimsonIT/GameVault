import { ShoppingCart, User } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { selectCartCount } from "../features/cart";
import { useAppSelector } from "../store/hooks";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import MainHeader from "../components/MainHeader";
import styles from "./MainLayout.module.scss";

export default function MainLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerGroup}>
            <Link className={styles.brand} to="/">
              <span className={styles.brandMark} aria-hidden="true" />
              GameVault
            </Link>

            <nav className={styles.nav} aria-label="Điều hướng chính">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.navLink} ${styles.navLinkActive}`
                      : styles.navLink
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className={styles.actions}>
            <Link className={styles.iconLink} to="/cart" aria-label="Giỏ hàng">
              <ShoppingCart size={20} aria-hidden="true" />
              {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            </Link>
            <Link className={styles.iconLink} to="/profile" aria-label="Tài khoản">
              <User size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
      <MainHeader sticky />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
