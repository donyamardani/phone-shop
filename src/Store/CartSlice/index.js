import { createSlice } from "@reduxjs/toolkit";

const initialState={
    items:[],
    totalPrice:0,
    totalPriceAfterDiscaunt:0,
}
const cartSlice=createSlice({
    name:'cartSlice',
    initialState,
    reducer:{

    }
})
export default cartSlice.reducer
export const {}=cartSlice.actions