import Link from "next/link";
import ProductCatalog from "@/components/products/ProductCatalog";
import { getAllProducts, getCategories } from "@/lib/products";

export const metadata = {
  title: "المنتجات",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({ searchParams }) {
  const { category } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-deep/60">
        <Link href="/" className="transition hover:text-brass-ink">
          الرئيسية
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-deep">المنتجات</span>
      </nav>
      <h1 className="mb-8 text-center text-3xl font-bold">المنتجات</h1>
      <ProductCatalog
        products={getAllProducts()}
        categories={getCategories()}
        initialCategory={typeof category === "string" ? category : undefined}
      />
    </div>
  );
}
