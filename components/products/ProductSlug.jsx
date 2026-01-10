"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import request from "@/services/api";
import { useParams } from "next/navigation";
import { addToCart } from "@/store/slices/cartSlice";
import { SpinnerButton } from "../common/Loader";

const ProductSlug = ({ slug }) => {
  const dispatch = useDispatch();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const getProduct = async () => {
      setLoading(true);
      try {
        const { data } = await request.get(`/products/${slug}`);
        setProduct(data);
      } catch (error) {
        toast.error("Serverda xatolik");
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [slug]);

  // FAKE DATA (keyin API bilan almashtirasan)

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Added to cart 🛒");
  };

  if (loading) {
    return <SpinnerButton />;
  }

  return (
    <section className="min-h-screen bg-white dark:bg-black text-gray-800 dark:text-gray-100 px-6 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[420px] rounded-3xl overflow-hidden bg-gray-100 dark:bg-zinc-900 flex items-center justify-center"
        >
          <Image
            src={product.image || "/public/file.svg"}
            alt={product.title || "product-title"}
            width={300}
            height={200}
            className="object-cover"
          />
        </motion.div>

        {/* INFO */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {product.description}
          </p>

          <p className="text-3xl font-semibold mb-8">${product.price}</p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="px-6 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-medium hover:scale-105 transition"
            >
              Add to Cart
            </button>

            <button className="px-6 py-3 rounded-xl border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-900 transition">
              Buy Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSlug;
