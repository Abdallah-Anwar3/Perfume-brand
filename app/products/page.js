import ProductCatalog from "@/components/products/ProductCatalog";
import { getAllProducts, getCategories } from "@/lib/products";

export const metadata = {
  title: "المنتجات",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-center text-3xl font-bold">المنتجات</h1>
      <ProductCatalog products={getAllProducts()} categories={getCategories()} />
    </div>
  );
}
