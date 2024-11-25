import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../react-redux/slices/cartSlice";

export const store = configureStore({
  reducer: { cart: cartReducer },
  devTools: true,
});
