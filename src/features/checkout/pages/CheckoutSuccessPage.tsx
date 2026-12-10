import { CircleCheck } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { formatCurrency } from "../../../utils/formatCurrency";
import { PAYMENT_METHODS } from "../constants/checkout.constants";
import type { Order } from "../types/checkout.types";
import styles from "./CheckoutSuccessPage.module.scss";

type LocationState = { order?: Order } | null;

export default function CheckoutSuccessPage() {
  const location = useLocation();
  const order = (location.state as LocationState)?.order;

  if (!order) {
    return <Navigate to="/cart" replace />;
  }

  const method = PAYMENT_METHODS.find((item) => item.id === order.method);

  return (
    <section className={styles.page}>
      <CircleCheck className={styles.icon} size={64} aria-hidden="true" />
      <h1 className={styles.title}>Thanh toán thành công</h1>
      <p className={styles.text}>
        Key bản quyền sẽ được gửi về <strong>{order.email}</strong> kèm hướng dẫn kích hoạt.
      </p>

      <dl className={styles.details}>
        <div className={styles.row}>
          <dt>Mã đơn hàng</dt>
          <dd>{order.code}</dd>
        </div>
        <div className={styles.row}>
          <dt>Số sản phẩm</dt>
          <dd>{order.items.length}</dd>
        </div>
        <div className={styles.row}>
          <dt>Phương thức</dt>
          <dd>{method?.name}</dd>
        </div>
        <div className={styles.row}>
          <dt>Tổng thanh toán</dt>
          <dd className={styles.total}>{formatCurrency(order.total)}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Link className={styles.primaryButton} to="/">
          Về trang chủ
        </Link>
        <Link className={styles.secondaryButton} to="/games">
          Tiếp tục mua sắm
        </Link>
      </div>
    </section>
  );
}
