import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/products/ProductGrid";
import {
  getCollectionBySlug,
  getCollections,
  getProductsByCollection,
} from "@/lib/collections";

export function generateStaticParams() {
  return getCollections().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};

  return {
    title: `${collection.nameAr} — ${collection.nameEn}`,
    description: collection.blurb,
    alternates: { canonical: `/collections/${slug}` },
    openGraph: {
      title: collection.nameEn,
      description: collection.blurb,
      url: `/collections/${slug}`,
    },
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-burgundy/85">
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <Link href="/collections" className="transition hover:text-burgundy">
          الأقسام
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-burgundy">{collection.nameAr}</span>
      </nav>
      <h1 data-reveal className="text-center text-3xl font-bold">{collection.nameAr}</h1>
      <p dir="ltr" className="mt-1 text-center text-sm text-burgundy/85">
        {collection.nameEn}
      </p>
      <p className="mb-8 mt-3 text-center">{collection.blurb}</p>
      <ProductGrid products={products} />
    </div>
  );
}
