import type { CartItem } from "../../cart";

export type OrderItem = CartItem & {
  key: string;
};

export type OrderPaymentMethod = {
  id: string;
  name: string;
};

export type Order = {
  code: string;
  email: string;
  paymentMethod: OrderPaymentMethod;
  transactionId: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode?: string;
  createdAt: string;
};

export type OrderState = {
  orders: Order[];
};

export type LibraryEntry = {
  item: OrderItem;
  orderCode: string;
  purchasedAt: string;
};