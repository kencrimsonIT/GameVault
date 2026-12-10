import { CircleCheck, ShieldCheck, Tag, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../../utils/formatCurrency";
import type { CartItem } from "../../cart";
import type { Coupon } from "../types/checkout.types";
import styles from "./OrderSummary.module.scss";

type Props = {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  coupon: Coupon | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
};

export default function OrderSummary({
  items,
  subtotal,
  discount,
  total,
  coupon,
  onApplyCoupon,
  onRemoveCoupon,
}: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function handleApply() {
    if (!onApplyCoupon(code)) {
      setError("Mã giảm giá không hợp lệ");
      return;
    }
    setError("");
    setCode("");
  }

  return (
    <div className={styles.wrapper}>
      <aside className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Tóm tắt đơn hàng ({items.length})</h2>
          <Link className={styles.editLink} to="/cart">
            Sửa giỏ hàng
          </Link>
        </div>

        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <img
                className={styles.cover}
                src={item.cover || undefined}
                alt={`Ảnh bìa ${item.title}`}
                loading="lazy"
              />
              <div className={styles.itemInfo}>
                <div className={styles.itemTop}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <span className={styles.itemPrice}>{formatCurrency(item.price)}</span>
                </div>
                <div className={styles.itemMeta}>
                  <span className={styles.chip}>
                    {item.platform ? `${item.platform} key` : "Key bản quyền"}
                  </span>
                  <span className={styles.edition}>{item.edition ?? item.developer}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.coupon}>
          <div
            className={
              coupon ? `${styles.couponRow} ${styles.couponApplied}` : styles.couponRow
            }
          >
            <div className={styles.couponField}>
              <input
                className={styles.couponInput}
                type="text"
                placeholder="Nhập mã giảm giá"
                aria-label="Mã giảm giá"
                value={coupon ? coupon.code : code}
                disabled={coupon !== null}
                onChange={(event) => {
                  setCode(event.target.value);
                  setError("");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleApply();
                  }
                }}
              />
              {coupon && (
                <CircleCheck className={styles.couponCheck} size={18} aria-hidden="true" />
              )}
            </div>
            <button
              className={styles.couponButton}
              type="button"
              onClick={handleApply}
              disabled={coupon !== null || code.trim() === ""}
            >
              {coupon ? "Đã áp dụng" : "Áp dụng"}
            </button>
          </div>

          {coupon && (
            <p className={styles.couponHint}>
              <Tag size={14} aria-hidden="true" />
              {coupon.description}
              <button className={styles.couponRemove} type="button" onClick={onRemoveCoupon}>
                Gỡ mã
              </button>
            </p>
          )}
          {error && (
            <p className={styles.couponError} role="alert">
              {error}
            </p>
          )}
        </div>

        <div className={styles.lines}>
          <div className={styles.line}>
            <span>Tạm tính</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {coupon && (
            <div className={styles.line}>
              <span>Mã giảm giá ({coupon.code})</span>
              <span className={styles.green}>-{formatCurrency(discount)}</span>
            </div>
          )}
          <div className={styles.line}>
            <span>Thuế VAT (8%)</span>
            <span>Đã bao gồm</span>
          </div>
          <div className={styles.line}>
            <span>Phí dịch vụ thanh toán</span>
            <span className={styles.green}>Miễn phí (0đ)</span>
          </div>
        </div>

        <div className={styles.totalBox}>
          <div className={styles.totalGroup}>
            <span className={styles.totalLabel}>Tổng thanh toán</span>
            <strong className={styles.totalValue}>{formatCurrency(total)}</strong>
          </div>
          {discount > 0 && (
            <span className={styles.saved}>Đã tiết kiệm {formatCurrency(discount)}</span>
          )}
        </div>
      </aside>

      <div className={styles.notes}>
        <div className={styles.note}>
          <span className={styles.noteIcon}>
            <Zap size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className={styles.noteTitle}>Kích hoạt tự động sau 30 giây</h3>
            <p className={styles.noteText}>
              Mã bản quyền và link kích hoạt được hiển thị trực tiếp ngay sau khi chuyển khoản
              thành công.
            </p>
          </div>
        </div>
        <div className={styles.note}>
          <span className={styles.noteIcon}>
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className={styles.noteTitle}>Giao dịch mã hóa SSL 256-bit</h3>
            <p className={styles.noteText}>
              Bảo mật thông tin tài khoản và hoàn tiền 100% nếu key bị lỗi hoặc đã kích hoạt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
