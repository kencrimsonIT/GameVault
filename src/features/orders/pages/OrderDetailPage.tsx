import { ArrowRight, CalendarDays, Check, CircleAlert, Info, KeyRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../../../store/hooks";
import OrderKeyCard from "../components/OrderKeyCard";
import OrderPaymentSummary from "../components/OrderPaymentSummary";
import { selectOrderByCode } from "../slices/orderSlice";
import { formatOrderDate } from "../utils/formatOrderDate";
import styles from "./OrderDetailPage.module.scss";

export default function OrderDetailPage() {
  const { code } = useParams<{ code: string }>();
  const order = useAppSelector((state) => selectOrderByCode(state, code));

  if (!order) {
    return (
      <section className={styles.empty}>
        <CircleAlert className={styles.emptyIcon} size={48} aria-hidden="true" />
        <h1 className={styles.emptyTitle}>Không tìm thấy đơn hàng</h1>
        <p className={styles.emptyText}>
          Đơn hàng không tồn tại hoặc đã bị xóa khỏi trình duyệt này.
        </p>
        <Link className={styles.primaryButton} to="/games">
          Khám phá Games
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.iconBox}>
          <Check size={40} aria-hidden="true" />
        </span>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          Giao dịch đã xác thực
        </span>
        <h1 className={styles.title}>Thanh toán thành công! Cảm ơn bạn đã mua hàng.</h1>
        <p className={styles.subtitle}>
          Mã bản quyền kích hoạt đã sẵn sàng và được gửi đến email:{" "}
          <span className={styles.email}>{order.email}</span>.
        </p>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.meta}>
            <span className={styles.orderCode}>Mã đơn #{order.code}</span>
            <span className={styles.date}>
              <CalendarDays size={16} aria-hidden="true" />
              Ngày đặt: {formatOrderDate(order.createdAt)}
            </span>
          </div>
          <span className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Đã thanh toán (Hoàn tất)
          </span>
        </div>

        <div className={styles.body}>
          <div className={styles.vaultHeader}>
            <h2 className={styles.vaultTitle}>
              <KeyRound size={22} aria-hidden="true" />
              Khu vực mã kích hoạt trực tiếp (Key Vault)
            </h2>
            <span className={styles.vaultHint}>Kích hoạt ngay trên nền tảng tương ứng</span>
          </div>

          <div className={styles.keys}>
            {order.items.map((item) => (
              <OrderKeyCard key={item.id} item={item} />
            ))}
          </div>

          <hr className={styles.divider} />

          <OrderPaymentSummary order={order} />

          <div className={styles.actions}>
            <Link className={styles.secondaryButton} to="/profile?tab=library">
              Xem trong Tài khoản & Đơn hàng
            </Link>
            <Link className={styles.primaryButton} to="/games">
              Tiếp tục khám phá Games
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.support}>
          <span className={styles.supportText}>
            <Info size={18} aria-hidden="true" />
            Cần hỗ trợ nhập mã kích hoạt hoặc yêu cầu xuất hóa đơn VAT điện tử?
          </span>
          <a className={styles.supportLink} href="#">
            Liên hệ Hỗ trợ 24/7
          </a>
        </div>
      </div>
    </section>
  );
}
