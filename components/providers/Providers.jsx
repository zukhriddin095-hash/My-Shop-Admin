"use client";

import { store } from "@/store";
import ReduxProvider from "@/store/provider";
import { loadToken } from "@/store/slices/authSlice";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";

export default function Providers({ children }) {
  function InitAuth() {
    useEffect(() => {
      store.dispatch(loadToken());
    }, []);
    return null;
  }
  return (
    <ReduxProvider>
      <InitAuth />
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
    </ReduxProvider>
  );
}
