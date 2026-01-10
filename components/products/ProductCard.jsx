"use client";

import { addToCart } from "@/store/slices/cartSlice";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  return (
    <div
      onClick={() => router.replace(`/product/${product.id}`)}
      className="group rounded-2xl border border-zinc-200 dark:border-zinc-800
      bg-white dark:bg-zinc-900 p-4 transition hover:shadow-lg cursor-pointer"
    >
      {/* IMAGE */}
      <div className="relative h-48 w-full">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain group-hover:scale-105 transition"
        />
      </div>

      {/* CONTENT */}
      <div className="mt-4 space-y-2">
        <h3 className="text-sm font-medium line-clamp-2 text-zinc-900 dark:text-zinc-100">
          {product.title}
        </h3>

        <p className="text-lg font-bold text-zinc-900 dark:text-white">
          ${product.price}
        </p>

        {/* BUTTON */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(addToCart(product));
            toast.success(`${product.title} added to cart 🛒`);
          }}
          className="mt-3 cursor-pointer flex w-full items-center justify-center gap-2
          rounded-xl bg-black px-4 py-2 text-sm text-white
          hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <ShoppingCart size={18} />
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
