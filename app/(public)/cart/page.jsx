"use client";

import {
  decreaseQty,
  increaseQty,
  removeFromCart,
  clearCart,
} from "@/store/slices/cartSlice";
import { ArrowLeftCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Page = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const router = useRouter();

  const totalPrice = cartItems?.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <Fragment>
      <div className="container mx-auto">
        <Link href={"/"} className="fixed z-20 top-5 right-5 cursor-pointer">
          <ArrowLeftCircle className="  dark:text-zinc-300" />
        </Link>
        <div className=" p-6 min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

          {cartItems?.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            <div className="grid gap-6">
              {cartItems?.map((item, i) => (
                <div
                  onClick={() => router.replace(`/product/${item.id}`)}
                  key={i}
                  className="bg-white dark:bg-zinc-700 p-4 rounded-lg shadow flex flex-col md:flex-row items-center gap-4"
                >
                  {/* Product Image */}
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={150}
                      height={50}
                      effect="blur"
                      className="w-32 h-32 object-contain"
                    />
                  ) : (
                    <></>
                  )}

                  {/* Product Image */}

                  {/* Product Info */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-gray-600 dark:text-zinc-300">
                      ${item.price}
                    </p>
                  </div>
                  {/* Product Info */}

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                      className="bg-gray-200 dark:bg-zinc-700 dark:border cursor-pointer border-zinc-700 dark:border-zinc-300 px-2 py-1 rounded hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="px-2">{item.qty}</span>
                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                      className="bg-gray-200 dark:bg-zinc-700  dark:border cursor-pointer border-zinc-700 dark:border-zinc-300 px-2 py-1 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                  {/* Quantity Controls */}

                  {/* Remove Button */}
                  <button
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      toast.warn(`${item.title} deleted to cart 🛒`);
                    }}
                    className="text-red-500 hover:text-red-700 font-semibold"
                  >
                    Remove
                  </button>
                  {/* Remove Button */}
                </div>
              ))}

              {/* Total */}
              <div className="text-right text-xl font-bold mt-4">
                Total: ${totalPrice?.toFixed(2)}
              </div>
              {/* Total */}

              {/* Checkout Button */}
              <div className="text-right mt-2">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                >
                  Checkout
                </button>
              </div>
              {/* Checkout Button */}
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default Page;
