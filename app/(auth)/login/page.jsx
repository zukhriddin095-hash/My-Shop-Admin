"use client";

import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { isAuth, loading, error } = useSelector((state) => state.auth);

  console.log(isAuth);
  console.log(loading);
  console.log(error);

  const handleLogin = () => {
    dispatch(
      loginUser({
        username: "mor_2314",
        password: "83r5^_",
      })
    );
  };

  useEffect(() => {
    if (isAuth) router.push("/");
  }, [isAuth, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border p-6">
        <h1 className="mb-6 text-2xl font-bold text-center">Login</h1>

        <button
          onClick={handleLogin}
          className="w-full rounded-lg bg-black py-3 text-white"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-500 text-center">{error}</p>
        )}
      </div>
    </div>
  );
}
