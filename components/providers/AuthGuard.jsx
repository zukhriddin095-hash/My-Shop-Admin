"use client";

import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuard({ children }) {
  const { isAuth } = useSelector((state) => state.auth);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Agar login bo‘lmagan bo‘lsa → login page
    if (!isAuth && !pathname.startsWith("/login")) {
      router.replace("/login");
    }

    // Agar login bo‘lgan bo‘lsa → login pagega kiritmaymiz
    if (isAuth && pathname.startsWith("/login")) {
      router.replace("/");
    }
  }, [isAuth, pathname]);

  return children;
}
