import Link from "next/link";
import { Suspense } from "react";
import ProductCatalog from "@/components/products/ProductCatalog";
import { getCollections } from "@/lib/collections";
import { getAllProducts, getCategories, getFamilies } from "@/lib/products";

export const metadata = {
  title: "المنتجات",
  description: "تصفّح كل عطور وبوكسات أثر العود مع البحث بالنوتات والعائلات العطرية والأقسام.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-burgundy/85">
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-burgundy">المنتجات</span>
      </nav>
      <h1 data-reveal className="mb-8 text-center text-3xl font-bold">
        المنتجات
      </h1>
      <Suspense fallback={null}>
        <ProductCatalog
          products={getAllProducts()}
          categories={getCategories()}
          collections={getCollections()}
          families={getFamilies()}
        />
      </Suspense>
    </div>
  );
}
