import type { Coupon, PaymentMethod } from "../types/checkout.types";

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "momo",
    name: "Ví MoMo",
    description: "Quét mã QR MoMo tức thì qua ứng dụng di động",
    logo: "MoMo",
    badge: "Khuyên dùng",
  },
  {
    id: "vnpay",
    name: "VNPAY-QR",
    description: "Hỗ trợ hơn 40 ứng dụng ngân hàng và ví điện tử VNPAY",
    logo: "VNPAY",
  },
  {
    id: "card",
    name: "Thẻ Quốc tế (Visa / Mastercard / JCB)",
    description: "Cổng thanh toán bảo mật 3D Secure",
    chips: ["VISA", "MC"],
  },
  {
    id: "vietqr",
    name: "Chuyển khoản ngân hàng 24/7 (VietQR)",
    description: "Tự động nhận diện thanh toán và giải phóng key sau 15s",
    logo: "VietQR",
  },
];

// Demo
export const COUPONS: Coupon[] = [
  {
    code: "VAULT50K",
    amount: 50000,
    description: "Giảm trực tiếp 50.000đ cho thành viên GameVault",
  },
];

export function findCoupon(code: string) {
  return COUPONS.find((coupon) => coupon.code === code.trim().toUpperCase());
}
