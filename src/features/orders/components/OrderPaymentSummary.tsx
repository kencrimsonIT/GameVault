import { CreditCard, Lock } from "lucide-react";
import { formatCurrency } from "../../../utils/formatCurrency";
import type { Order } from "../types/order.types";
import styles from "./OrderPaymentSummary.module.scss";

type Props = {
  order: Order;
};

const LOGOS: Record<string, string> = {
  momo: "MoMo",
  vnpay: "VNPAY",
  vietqr: "VietQR",
};

export default function OrderPaymentSummary({ order }: Props) {
  const { paymentMethod } = order;
  const logoClass = [styles.logo, styles[`logo-${paymentMethod.id}`]].filter(Boolean).join(" ");

  return (
    <div className={styles.summary}>
      <div className={styles.method}>
        <h3 className={styles.heading}>Phương thức & giao dịch</h3>
        <div className={styles.methodRow}>
          <span className={logoClass} aria-hidden="true">
            {LOGOS[paymentMethod.id] ?? <CreditCard size={22} />}
          </span>
          <div>
            <p className={styles.methodName}>{paymentMethod.name}</p>
            <p className={styles.methodMeta}>
              Giao dịch tức thời • Mã GD: {order.transactionId}
            </p>
          </div>
        </div>
        <p className={styles.secure}>
          <Lock size={16} aria-hidden="true" />
          Giao dịch được bảo vệ bởi chứng chỉ mã hoá SSL 256-bit
        </p>
      </div>

      <div className={styles.bill}>
        {order.items.map((item) => (
          <div key={item.id} className={styles.line}>
            <span>{item.title}</span>
            <span>{formatCurrency(item.price)}</span>
          </div>
        ))}
        {order.discount > 0 && (
          <div className={`${styles.line} ${styles.discount}`}>
            <span>
              {order.couponCode ? `Mã giảm giá (${order.couponCode})` : "Khuyến mãi Voucher GameVault"}
            </span>
            <span>-{formatCurrency(order.discount)}</span>
          </div>
        )}
        <div className={styles.total}>
          <span className={styles.totalLabel}>Tổng tiền đã thanh toán:</span>
          <strong className={styles.totalValue}>{formatCurrency(order.total)}</strong>
        </div>
      </div>
    </div>
  );
}
