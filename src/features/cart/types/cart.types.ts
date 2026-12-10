export type CartItem = {
  id: number;
  title: string;
  developer: string;
  cover: string;
  price: number;
  originalPrice: number;
  platform?: string;
  edition?: string;
};

export type CartState = {
  items: CartItem[];
};
