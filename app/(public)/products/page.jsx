"use client";

import ProductsSection from "@/components/products/ProductsSection";
import { fetchProducts } from "@/store/slices/productSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.products);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return <ProductsSection products={list} loading={loading} />;
}
