import { CircleHelp, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./CheckoutHeader.module.scss";

type Props = {
  step: number;
};

const steps = [
  { number: 1, label: "Giỏ hàng" },
  { number: 2, label: "Thanh toán" },
  { number: 3, label: "Hoàn tất" },
];

export default function CheckoutHeader({ step }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.group}>
          <Link className={styles.brand} to="/">
            <span className={styles.brandMark}>GV</span>
            GameVault
          </Link>

          <ol className={styles.steps} aria-label="Các bước đặt hàng">
            {steps.map((item) => {
              const content = (
                <>
                  <span className={styles.stepNumber}>{item.number}</span>
                  {item.label}
                </>
              );

              return (
                <li
                  key={item.number}
                  className={
                    item.number === step ? `${styles.step} ${styles.stepActive}` : styles.step
                  }
                  aria-current={item.number === step ? "step" : undefined}
                >
                  {item.number === 1 ? (
                    <Link className={styles.stepLink} to="/cart">
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.actions}>
          <span className={styles.ssl}>
            <Lock size={14} aria-hidden="true" />
            SSL 256-bit encrypted
          </span>
          <button className={styles.helpButton} type="button" aria-label="Trợ giúp">
            <CircleHelp size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
