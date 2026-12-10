import { CreditCard, QrCode } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { PAYMENT_METHODS } from "../constants/checkout.constants";
import type { CheckoutFormValues } from "../schemas/checkout.schema";
import styles from "./PaymentMethodCard.module.scss";

export default function PaymentMethod() {
  const { register, control } = useFormContext<CheckoutFormValues>();
  const selected = useWatch({ control, name: "method" });

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.step}>2</span>
          Phương thức thanh toán
        </h2>
        <span className={styles.tag}>Không phí giao dịch</span>
      </div>

      <div className={styles.list} role="radiogroup" aria-label="Phương thức thanh toán">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selected === method.id;

          return (
            <label
              key={method.id}
              className={
                isSelected ? `${styles.option} ${styles.optionSelected}` : styles.option
              }
            >
              <span className={styles.optionRow}>
                <input
                  className={styles.radio}
                  type="radio"
                  value={method.id}
                  {...register("method")}
                />

                <span
                  className={`${styles.logo} ${styles[`logo-${method.id}`]}`}
                  aria-hidden="true"
                >
                  {method.id === "card" ? <CreditCard size={22} /> : method.logo}
                </span>

                <span className={styles.optionText}>
                  <span className={styles.optionName}>{method.name}</span>
                  <span className={styles.optionDescription}>{method.description}</span>
                </span>

                {method.badge && <span className={styles.badge}>{method.badge}</span>}

                {method.chips && (
                  <span className={styles.chips}>
                    {method.chips.map((chip) => (
                      <span key={chip} className={styles.chip}>
                        {chip}
                      </span>
                    ))}
                  </span>
                )}
              </span>

              {isSelected && method.id === "momo" && (
                <span className={styles.qrPanel}>
                  <span className={styles.qrBox}>
                    <QrCode size={32} aria-hidden="true" />
                    <span>Quét mã MoMo</span>
                  </span>
                  <span className={styles.qrText}>
                    <strong>Mã thanh toán động sẽ hiển thị sau khi bấm xác nhận.</strong>
                    <span>
                      Mở App MoMo &gt; Quét QR &gt; Đơn hàng hoàn tất và nhận key trong 30 giây.
                    </span>
                  </span>
                </span>
              )}
            </label>
          );
        })}
      </div>
    </section>
  );
}
