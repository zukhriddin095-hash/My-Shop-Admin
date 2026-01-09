"use client";
import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section className="container mx-auto max-w-7xl px-6 py-20 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
      {["10k+ Products", "5k+ Orders", "99.9% Uptime", "24/7 Support"].map(
        (stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-zinc-900 dark:text-white"
          >
            {stat}
          </motion.div>
        )
      )}
    </section>
  );
}
