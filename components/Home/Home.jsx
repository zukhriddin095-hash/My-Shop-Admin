"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  return (
    <section className="container mx-auto">
      {/* <Image
        src="https://img.freepik.com/free-photo/black-friday-sales-sign-neon-light_23-2151833076.jpg?semt=ais_hybrid&w=740&q=80"
        alt="Black Friday Sale"
        width={74}
        height={50}
        className="rounded-xl"
      /> */}
      <div
        className=" inset-0 bg-gradient-to-br
        from-indigo-100 via-white to-white
        dark:from-zinc-900 dark:via-zinc-950 dark:to-black"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 text-center"
      >
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block rounded-full border px-4 py-1 text-sm font-medium
            text-indigo-600 border-indigo-200
            dark:text-indigo-400 dark:border-indigo-900"
        >
          🚀 Modern E-commerce Admin
        </motion.span>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl
            text-zinc-900 dark:text-white"
        >
          Manage your shop <br />
          <span className="text-indigo-600 dark:text-indigo-400">
            smarter & faster
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mx-auto mt-6 max-w-2xl text-lg
            text-zinc-600 dark:text-zinc-400"
        >
          A modern admin dashboard built with Next.js, Tailwind CSS, Redux
          Toolkit, and shadcn/ui.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => router.replace("/products")}
            className="rounded-xl bg-indigo-600 px-8 py-3 text-base font-semibold text-white
              hover:bg-indigo-700 transition"
          >
            Get Started
          </button>

          <button
            onClick={() => router.replace("/dashboard")}
            className="rounded-xl border px-8 py-3 text-base font-semibold
              text-zinc-900 border-zinc-300 hover:bg-zinc-100
              dark:text-white dark:border-zinc-700 dark:hover:bg-zinc-800 transition"
          >
            View Dashboard
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
