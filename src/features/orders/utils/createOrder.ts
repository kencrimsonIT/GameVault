import type { CartItem } from "../../cart";
import type { Order, OrderPaymentMethod } from "../types/order.types";

type CreateOrderInput = {
  items: CartItem[];
  email: string;
  paymentMethod: OrderPaymentMethod;
  subtotal: number;
  discount: number;
  total: number;
  couponCode?: string;
};

const DIGITS = "0123456789";
const KEY_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

function randomChars(length: number, chars: string) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Demo key only
function generateGameKey(title: string, platform?: string) {
  const isEpic = (platform ?? "").toLowerCase().includes("epic");
  const word = title
    .replace(/[^a-z0-9]/gi, "")
    .toUpperCase()
    .slice(0, isEpic ? 4 : 5);

  return [
    isEpic ? "EPIC" : "GV",
    word,
    randomChars(4, DIGITS),
    randomChars(4, KEY_CHARS),
    randomChars(4, KEY_CHARS),
  ].join("-");
}

export function createOrder(input: CreateOrderInput): Order {
  return {
    code: `GV-${randomChars(6, DIGITS)}`,
    email: input.email,
    paymentMethod: input.paymentMethod,
    transactionId: `${input.paymentMethod.id.toUpperCase()}-${randomChars(7, DIGITS)}`,
    items: input.items.map((item) => ({
      ...item,
      key: generateGameKey(item.title, item.platform),
    })),
    subtotal: input.subtotal,
    discount: input.discount,
    total: input.total,
    couponCode: input.couponCode,
    createdAt: new Date().toISOString(),
  };
}
