import ProductGrid from "@/components/products/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { getRelatedProducts } from "@/lib/products";

export default function RelatedProducts({ product, limit = 4 }) {
  const related = getRelatedProducts(product, limit);
  if (!related.length) return null;

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 pb-16">
      <SectionHeading>منتجات مشابهة</SectionHeading>
      <ProductGrid products={related} />
    </section>
  );
}
