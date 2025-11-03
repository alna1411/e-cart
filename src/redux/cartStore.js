import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./productSlice"
import wishlistSlice from './Wishlist'
import cartSlice from './cartSlice'


 const CartStore = configureStore({
    reducer : {
      productReducer : productSlice,
      wishlistReducer : wishlistSlice,
      cartReducer : cartSlice

    }
 })

 export default CartStore