import { Mail, MailCheck } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { CheckoutFormValues } from "../schemas/checkout.schema";
import styles from "./CustomerInfo.module.scss";

export default function CustomerInfo() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.step}>1</span>
          Thông tin người mua & Nhận key bản quyền
        </h2>
        <span className={styles.tag}>Kích hoạt tức thì</span>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="fullName">
            Họ và tên *
          </label>
          <input
            id="fullName"
            className={styles.input}
            type="text"
            placeholder="Nguyễn Văn A"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className={styles.error} role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="phone">
            Số điện thoại <span className={styles.optional}>(tùy chọn)</span>
          </label>
          <input
            id="phone"
            className={styles.input}
            type="tel"
            placeholder="0987 654 321"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p className={styles.error} role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Email nhận khóa kích hoạt *
        </label>
        <div className={styles.inputWrapper}>
          <Mail className={styles.inputIcon} size={18} aria-hidden="true" />
          <input
            id="email"
            className={`${styles.input} ${styles.inputWithIcon}`}
            type="email"
            placeholder="ten@example.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className={styles.error} role="alert">
            {errors.email.message}
          </p>
        )}
        <p className={styles.hint}>
          <MailCheck size={16} aria-hidden="true" />
          Key game bản quyền sẽ gửi trực tiếp về email này.
        </p>
      </div>
    </section>
  );
}
