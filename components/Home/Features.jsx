"use client";

import { motion } from "framer-motion";
import { Package, ShoppingCart, BarChart3, Moon } from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Product Management",
    desc: "Easily manage and organize your products.",
  },
  {
    icon: ShoppingCart,
    title: "Order System",
    desc: "Track orders and manage carts in real time.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Understand sales and performance instantly.",
  },
  {
    icon: Moon,
    title: "Dark Mode",
    desc: "Clean UI with dark and light mode support.",
  },
];

export default function Features() {
  return (
    <section className="container mx-auto px-6 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-3xl font-bold text-zinc-900 dark:text-white"
      >
        Powerful features
      </motion.h2>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="rounded-2xl border p-6
              bg-white dark:bg-zinc-900
              border-zinc-200 dark:border-zinc-800"
          >
            <f.icon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
              {f.title}
            </h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
