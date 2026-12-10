import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, ShieldCheck, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { formatCurrency } from "../../../utils/formatCurrency";
import { clearCart, selectCartItems, selectCartTotal } from "../../cart";
import { addOrder, createOrder } from "../../orders";
import { selectProfile } from "../../profile";
import CustomerInfo from "../components/CustomerInfo";
import OrderSummary from "../components/OrderSummary";
import PaymentMethod from "../components/PaymentMethod";
import { PAYMENT_METHODS, findCoupon } from "../constants/checkout.constants";
import { checkoutSchema } from "../schemas/checkout.schema";
import type { CheckoutFormValues } from "../schemas/checkout.schema";
import type { Coupon } from "../types/checkout.types";
import styles from "./CheckoutPage.module.scss";

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);
  const profile = useAppSelector(selectProfile);
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  const discount = coupon ? Math.min(coupon.amount, subtotal) : 0;
  const total = subtotal - discount;

  const methods = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: profile.phone,
      email: profile.email,
      method: "momo",
      agreed: false,
    },
  });

  function handleApplyCoupon(code: string) {
    const found = findCoupon(code);
    if (!found) {
      return false;
    }
    setCoupon(found);
    return true;
  }

  function handleRemoveCoupon() {
    setCoupon(null);
  }

  function onSubmit(values: CheckoutFormValues) {
    const method = PAYMENT_METHODS.find((item) => item.id === values.method);

    const order = createOrder({
      items,
      email: values.email,
      paymentMethod: { id: values.method, name: method?.name ?? values.method },
      subtotal,
      discount,
      total,
      couponCode: coupon?.code,
    });

    dispatch(addOrder(order));
    dispatch(clearCart());
    navigate(`/orders/${order.code}`, { replace: true });
  }

  if (items.length === 0) {
    return (
      <section className={styles.empty}>
        <ShoppingCart className={styles.emptyIcon} size={48} aria-hidden="true" />
        <h1 className={styles.emptyTitle}>Không có sản phẩm để thanh toán</h1>
        <p className={styles.emptyText}>Hãy thêm game vào giỏ hàng trước khi thanh toán.</p>
        <Link className={styles.emptyButton} to="/games">
          Khám phá Games
        </Link>
      </section>
    );
  }

  const agreedError = methods.formState.errors.agreed;

  return (
    <section className={styles.page}>
      <div className={styles.titleRow}>
        <div className={styles.titleGroup}>
          <span className={styles.lockBox}>
            <Lock size={24} aria-hidden="true" />
          </span>
          <div>
            <h1 className={styles.title}>Thanh toán an toàn</h1>
            <p className={styles.subtitle}>
              Kiểm tra thông tin giao dịch và chọn phương thức thanh toán bản quyền tức thì
            </p>
          </div>
        </div>

        <span className={styles.live}>
          <span className={styles.liveDot} aria-hidden="true" />
          Hệ thống giao dịch trực tuyến 24/7
        </span>
      </div>

      <div className={styles.layout}>
        <FormProvider {...methods}>
          <form className={styles.form} onSubmit={methods.handleSubmit(onSubmit)} noValidate>
            <CustomerInfo />
            <PaymentMethod />

            <div className={styles.terms}>
              <label className={styles.termsLabel}>
                <input
                  className={styles.checkbox}
                  type="checkbox"
                  {...methods.register("agreed")}
                />
                <span>
                  Tôi đồng ý với <a href="#">Điều khoản dịch vụ</a> và{" "}
                  <a href="#">Chính sách hoàn tiền</a> của GameVault. Tôi hiểu rằng key bản
                  quyền điện tử sẽ được cấp vĩnh viễn và liên kết trực tiếp với email nhận.
                </span>
              </label>
              {agreedError && (
                <p className={styles.error} role="alert">
                  {agreedError.message}
                </p>
              )}
            </div>

            <button className={styles.submit} type="submit">
              <ShieldCheck size={20} aria-hidden="true" />
              Xác nhận thanh toán {formatCurrency(total)}
            </button>

            <p className={styles.shield}>
              <ShieldCheck size={14} aria-hidden="true" />
              Giao dịch được bảo vệ và quản lý bản quyền kỹ thuật số theo tiêu chuẩn GameVault
              Shield™
            </p>
          </form>
        </FormProvider>

        <OrderSummary
          items={items}
          subtotal={subtotal}
          discount={discount}
          total={total}
          coupon={coupon}
          onApplyCoupon={handleApplyCoupon}
          onRemoveCoupon={handleRemoveCoupon}
        />
      </div>
    </section>
  );
}
