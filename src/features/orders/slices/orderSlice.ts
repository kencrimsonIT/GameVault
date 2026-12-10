import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../store";
import { getStorage } from "../../../services/storage";
import { ORDER_STORAGE_KEY } from "../../../utils/constants";
import type { Order, OrderState } from "../types/order.types";

const initialState: OrderState = {
  orders: getStorage<Order[]>(ORDER_STORAGE_KEY, []),
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload);
    },
  },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;

export const selectOrders = (state: RootState) => state.orders.orders;

export const selectOrderByCode = (state: RootState, code?: string) =>
  state.orders.orders.find((order) => order.code === code);
