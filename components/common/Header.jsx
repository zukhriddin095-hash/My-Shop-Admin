"use client";

import Link from "next/link";
import React, { Fragment, useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";
import { Sling as Hamburger } from "hamburger-react";
import { ModeToggle } from "../ui/modalToggle";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const Header = () => {
  const [isOpen, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const route = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const cartItemsLength = useSelector((state) => state?.cart?.items?.length);

  return (
    <Fragment>
      <div
        className={`w-full fixed z-20 top-0 right-0 text-gray-700 bg-white transition-[0.2] dark:bg-black ${
          isScrolled
            ? "border-b border-zinc-800 dark:border-zinc-400 shadow-lg p-3 "
            : " border-none bg-transparent px-2 py-1"
        }`}
      >
        <div className="container mx-auto">
          <div className="flex justify-between items-center ">
            <Link
              className="flex items-center font-bold text-gray-900 dark:text-zinc-300"
              href="/"
            >
              MY-shop <span className="text-indigo-600 font-bold">.</span>{" "}
            </Link>

            <nav className=" hidden sm:flex dark:text-zinc-300  items-center gap-3.5">
              <Link href="/">Home</Link>
              <Link href="/products">Product</Link>
              <Link href="/about">About</Link>
            </nav>

            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={() => route.replace("/cart")}
                className="relative cursor-pointer dark:text-white"
              >
                <ShoppingCart
                  className="w-10 h-10 text-black dark:text-white"
                  size={40}
                />
                {cartItemsLength > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white p-1 rounded-lg text-[13px]">
                    {cartItemsLength}
                  </span>
                )}
              </button>
              <div className="dark:bg-zinc-300 rounded-lg">
                {" "}
                <ModeToggle />
              </div>
            </div>

            <div className="block sm:hidden dark:text-zinc-300">
              <Hamburger toggled={isOpen} toggle={setOpen} />
            </div>
          </div>
          {isOpen && (
            <>
              <div className="absolute top-20 right-6 border border-gray-500 bg-white dark:bg-black shadow-lg rounded-lg p-8 md:p-16 z-20">
                <div className="flex flex-col items-center gap-6 mb-6">
                  <button className="relative cursor-pointer">
                    <ShoppingCart
                      onClick={() => route.replace("/cart")}
                      size={40}
                      className="w-10 h-10 text-black dark:text-white"
                    />
                    <span className="absolute -top-1.25 -right-1.25 bg-red-600 text-white p-1 rounded-lg  text-[13px]">
                      {cartItemsLength}
                    </span>
                  </button>
                </div>
                <nav className="flex flex-col dark:text-zinc-300  items-center gap-5">
                  <Link href="/">Home</Link>
                  <Link href="/about">About</Link>
                  <Link href="/products">Product</Link>
                </nav>
              </div>
            </>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default Header;
