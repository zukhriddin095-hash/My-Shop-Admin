"use client";

import { motion } from "framer-motion";
import ProductGrid from "./ProductGrid";
import { ArrowLeftCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Fragment, useState } from "react";
import { SpinnerButton } from "../common/Loader";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function ProductsSection({ products, loading }) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 4;
  const currentProducts = products.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalPages = Math.ceil(products.length / perPage);

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const onNextPage = () => {
    if (!isLastPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };
  const prevPage = () => {
    if (!isFirstPage) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <Fragment>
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

        {loading ? (
          <SpinnerButton />
        ) : (
          <ProductGrid products={currentProducts} />
        )}

        <div className="mt-5">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  disabled={isFirstPage}
                  onClick={() => prevPage()}
                  className="cursor-pointer"
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (__, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    isActive={currentPage === i + 1}
                    className={"cursor-pointer"}
                    onClick={() => setCurrentPage((prev) => i + 1)}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  className="cursor-pointer"
                  disabled={isLastPage}
                  onClick={() => onNextPage()}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </section>
    </Fragment>
  );
}
