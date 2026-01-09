import { configureStore } from "@reduxjs/toolkit";

import auth from "./slices/authSlice";
import cart from "./slices/cartSlice";
import products from "./slices/productSlice";

export const store = configureStore({
  reducer: {
    auth: auth,
    cart: cart,
    products,
  },
});
