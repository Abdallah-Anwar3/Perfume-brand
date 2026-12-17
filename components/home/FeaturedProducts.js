import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FeaturedProducts({ products }) {
  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading>الأكثر مبيعًا</SectionHeading>
      <p className="-mt-4 mb-8 text-center text-sm text-burgundy/80">
        اختيارات عملائنا المفضّلة من عطور أثر العود
      </p>
      <ProductGrid products={products} columns="three" />
      <p className="mt-10 text-center">
        <Link
          href="/products"
          className="font-bold underline decoration-gold decoration-2 underline-offset-8"
        >
          عرض كل المنتجات
        </Link>
      </p>
    </section>
  );
}
