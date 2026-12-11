import { Library } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../store/hooks";
import { OrderKeyCard, selectLibrary } from "../../orders";
import styles from "./ProfileLibrary.module.scss";

function formatOrderDate(value: string | Date) {
  return new Intl.DateTimeFormat("vi-VN").format(new Date(value));
}

export default function ProfileLibrary() {
  const library = useAppSelector(selectLibrary);

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Đơn hàng & Thư viện Key</h2>
          <p className={styles.subtitle}>
            Mọi game bạn đã mua cùng mã kích hoạt được lưu tại đây.
          </p>
        </div>
        <span className={styles.count}>{library.length} bản quyền</span>
      </div>

      {library.length === 0 ? (
        <div className={styles.empty}>
          <Library className={styles.emptyIcon} size={44} aria-hidden="true" />
          <h3 className={styles.emptyTitle}>Thư viện của bạn đang trống</h3>
          <p className={styles.emptyText}>
            Các game sau khi thanh toán thành công sẽ xuất hiện ở đây.
          </p>
          <Link className={styles.emptyButton} to="/games">
            Khám phá Games
          </Link>
        </div>
      ) : (
        <ul className={styles.list}>
          {library.map((entry) => (
            <li key={entry.item.id} className={styles.entry}>
              <OrderKeyCard item={entry.item} />
              <p className={styles.meta}>
                Mua ngày {formatOrderDate(entry.purchasedAt)} •{" "}
                <Link className={styles.orderLink} to={`/orders/${entry.orderCode}`}>
                  Đơn #{entry.orderCode}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
