"use client";

import { useState } from "react";
import CategoryFilter from "@/components/products/CategoryFilter";
import ProductGrid from "@/components/products/ProductGrid";

const ALL = "الكل";

export default function ProductCatalog({ products, categories }) {
  const [selected, setSelected] = useState(ALL);

  const visible =
    selected === ALL
      ? products
      : products.filter((product) => product.category === selected);

  return (
    <>
      <CategoryFilter
        categories={[ALL, ...categories]}
        selected={selected}
        onSelect={setSelected}
      />
      <ProductGrid products={visible} />
    </>
  );
}
