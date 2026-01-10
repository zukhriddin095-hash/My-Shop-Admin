"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CTA() {
  const router = useRouter();
  return (
    <section className="container mx-auto py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-zinc-900 dark:text-white"
      >
        Start managing your store today
      </motion.h2>

      <motion.button
        onClick={() => router.replace("/cart")}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-8 rounded-xl bg-indigo-600 px-10 py-4 text-white font-semibold hover:bg-indigo-700"
      >
        Get Started
      </motion.button>
    </section>
  );
}
