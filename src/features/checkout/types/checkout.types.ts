export type PaymentMethodId = "momo" | "vnpay" | "card" | "vietqr";

export type PaymentMethod = {
  id: PaymentMethodId;
  name: string;
  description: string;
  logo?: string;
  badge?: string;
  chips?: string[];
};

export type Coupon = {
  code: string;
  amount: number;
  description: string;
};
