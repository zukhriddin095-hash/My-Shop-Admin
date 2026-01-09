"use client";

import { motion } from "framer-motion";
import ProductGrid from "./ProductGrid";
import { ArrowLeftCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProductsSection({ products }) {
  const router = useRouter();
  return (
    <section className="container mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <button
          onClick={() => router.replace("/")}
          className="fixed z-20 top-5 right-5 cursor-pointer"
        >
          <ArrowLeftCircle className="  dark:text-zinc-300" />
        </button>
        <h2 className="text-3xl md:text-4xl font-bold">
          Our <span className="text-primary">Products</span>
        </h2>
        <p className="mt-3 text-muted-foreground">
          Explore our latest products with modern design
        </p>
      </motion.div>

      <ProductGrid products={products} />
    </section>
  );
}
