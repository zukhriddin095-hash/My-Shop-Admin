"use client";

import { motion } from "framer-motion";
import { ArrowLeftCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();
  return (
    <section className="min-h-screen bg-white dark:bg-black text-gray-800 dark:text-gray-100 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => router.replace("/")}
          className="fixed z-20 top-5 right-5 cursor-pointer"
        >
          <ArrowLeftCircle className="  dark:text-zinc-300" />
        </button>
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Our Store
          </h1>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            We create a seamless shopping experience with high-quality products,
            fast delivery, and customer-first support.
          </p>
        </motion.div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {[
            {
              title: "High Quality",
              desc: "Only verified and top-rated products from trusted suppliers.",
            },
            {
              title: "Fast Delivery",
              desc: "Quick and reliable shipping to your doorstep.",
            },
            {
              title: "Secure Payment",
              desc: "Your payments are protected with modern security systems.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-8 rounded-2xl bg-gray-100 dark:bg-zinc-900 shadow"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-24"
        >
          {[
            { label: "Products", value: "1K+" },
            { label: "Customers", value: "5K+" },
            { label: "Orders", value: "10K+" },
            { label: "Countries", value: "12" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gray-100 dark:bg-zinc-900"
            >
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to shop with us?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Discover our latest collections and best deals.
          </p>
          <button
            onClick={() => router.replace("/products")}
            className="px-8 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-medium hover:scale-105 transition"
          >
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
