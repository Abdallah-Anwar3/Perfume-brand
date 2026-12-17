import Link from "next/link";
import ProductCatalog from "@/components/products/ProductCatalog";
import { getCollections } from "@/lib/collections";
import { getAllProducts, getCategories, getFamilies } from "@/lib/products";

export const metadata = {
  title: "المنتجات",
  description: "تصفّح كل عطور وبوكسات أثر العود مع البحث بالنوتات والعائلات العطرية والأقسام.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({ searchParams }) {
  const { category, family, collection, q, favorites } = await searchParams;

  const catalogKey = [category, collection, family, q, favorites]
    .map((v) => (typeof v === "string" ? v : ""))
    .join("|");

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
      <ProductCatalog
        key={catalogKey}
        products={getAllProducts()}
        categories={getCategories()}
        initialCategory={typeof category === "string" ? category : undefined}
        collections={getCollections()}
        initialCollection={typeof collection === "string" ? collection : undefined}
        families={getFamilies()}
        initialFamily={typeof family === "string" ? family : undefined}
        initialQuery={typeof q === "string" ? q : ""}
        initialFavoritesOnly={favorites === "1" || favorites === "true"}
      />
    </div>
  );
}
