import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPrice: 0,
    totalPriceAfterDiscount: 0 ,
};

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState,
    reducers: { 
        clear: (state) => { 
            state.items = [];
            state.totalPrice = 0;
            state.totalPriceAfterDiscount = 0;
        },
        
        removeFromCart: (state, action) => {  
            state.items = state.items.filter((pr) => {
                if (pr._id === action.payload) { 
                    pr.cartQuantity--;
                    state.totalPrice -= pr.price;  
                    state.totalPriceAfterDiscount -= pr.priceAfterDiscount;
                    
                    if (pr.cartQuantity <= 0) {
                        return false;
                    }
                }
                return true; 
            });
        },
        
        addToCart: (state, action) => {
            let exists = false;
            
            // اگر قبلاً در سبد باشد، فقط +1
            state.items = state.items.map((pr) => {
                if (pr._id === action.payload._id) {
                    pr.cartQuantity++;
                    exists = true;
                }
                return pr;
            });
            
            // اگر جدید است، اضافه کن
            if (!exists) {
                state.items.push({
                    ...action.payload,
                    cartQuantity: 1
                });
            }
            
            state.totalPrice += action.payload.price;
            state.totalPriceAfterDiscount += action.payload.priceAfterDiscount || action.payload.price;
        },
        
        increaseQuantity: (state, action) => {
            const item = state.items.find(pr => pr._id === action.payload);
            if (item) {
                item.cartQuantity++;
                state.totalPrice += item.price;
                state.totalPriceAfterDiscount += item.priceAfterDiscount || item.price;
            }
        },
        
        decreaseQuantity: (state, action) => {
            const item = state.items.find(pr => pr._id === action.payload);
            if (item && item.cartQuantity > 1) {
                item.cartQuantity--;
                state.totalPrice -= item.price;
                state.totalPriceAfterDiscount -= item.priceAfterDiscount || item.price;
            }
        }
    }
});

export default cartSlice.reducer;
export const { 
    addToCart, 
    clear, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity 
} = cartSlice.actions;