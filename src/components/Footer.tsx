import styles from "./Footer.module.scss";

const footerLinks = [
  { label: "Điều khoản dịch vụ", href: "#" },
  { label: "Chính sách bảo mật", href: "#" },
  { label: "Hỗ trợ khách hàng", href: "#" },
  { label: "Giao dịch an toàn", href: "#" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <span className={styles.footerName}>GameVault</span>
          <span className={styles.footerDivider} aria-hidden="true">
            •
          </span>
          <span className={styles.footerCopyright}>
            © {new Date().getFullYear()} GameVault. Mọi quyền được bảo lưu.
          </span>
        </div>

        <nav className={styles.footerLinks} aria-label="Liên kết chân trang">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
