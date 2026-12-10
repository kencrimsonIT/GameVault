import type { CartItem } from "../../cart";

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

export type Order = {
  code: string;
  email: string;
  method: PaymentMethodId;
  total: number;
  items: CartItem[];
  createdAt: string;
};
