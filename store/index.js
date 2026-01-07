import { configureStore } from "@reduxjs/toolkit";

import auth from "./slices/authSlice";
import cart from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    auth: auth,
    cart: cart,
  },
});
