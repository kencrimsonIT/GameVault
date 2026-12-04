import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "../../../store";

type WishlistState = {
    ids: number[]
}

const initialState: WishlistState = {
    ids: [],
}

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        toggleWishlist(state, action: PayloadAction<number>) {
            const id = action.payload
            if (state.ids.includes(id)) {
                state.ids = state.ids.filter(savedId => savedId !== id)
            } else {
                state.ids.push(id)
            }
        },
        clearWishlist(state) {
            state.ids = []
        },
    },
})

export const {toggleWishlist, clearWishlist} = wishlistSlice.actions
export default wishlistSlice.reducer

export const selectWishlistIds = (state: RootState) => state.wishlist.ids
export const selectWishlistCount = (state: RootState) => state.wishlist.ids.length
export const selectIsWishlisted = (id: number) => (state: RootState) => state.wishlist.ids.includes(id)