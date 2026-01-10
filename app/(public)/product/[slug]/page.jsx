import ProductSlug from "@/components/products/ProductSlug";
import { ArrowLeftCircle } from "lucide-react";
import Link from "next/link";
import React from "react";
import { use } from "react";

function page({ params }) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { slug } = use(params);

  return (
    <div>
      <Link
        href={"/products"}
        className="fixed z-20 top-5 right-5 cursor-pointer"
      >
        <ArrowLeftCircle className="  dark:text-zinc-300" />
      </Link>
      <ProductSlug slug={slug} />
    </div>
  );
}

export default page;
