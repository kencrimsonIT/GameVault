import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";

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