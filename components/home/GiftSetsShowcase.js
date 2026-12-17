import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProductsByCollection } from "@/lib/collections";

export default function GiftSetsShowcase() {
  const sets = getProductsByCollection("sets");
  if (!sets.length) return null;

  return (
    <section data-reveal className="border-y border-chocolate/15 bg-beige/45 px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>بوكسات الهدايا والمجموعات</SectionHeading>
        <p className="-mt-4 mb-8 text-center text-sm text-burgundy/80">
          اختيارات جاهزة للإهداء أو لتجربة أكثر من عطر في مجموعة واحدة
        </p>
        <ProductGrid products={sets} />
        <p className="mt-8 text-center">
          <Link
            href="/collections/sets"
            className="font-bold underline decoration-gold decoration-2 underline-offset-8"
          >
            عرض كل البوكسات
          </Link>
        </p>
      </div>
    </section>
  );
}
