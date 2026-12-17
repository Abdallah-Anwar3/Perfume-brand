import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/products/ProductGrid";
import {
  getCollectionBySlug,
  getCollections,
  getProductsByCollection,
} from "@/lib/collections";
import { SITE_URL } from "@/lib/site";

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
      title: `${collection.nameAr} — ${collection.nameEn}`,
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
  const allCollections = getCollections();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "الأقسام", item: `${SITE_URL}/collections` },
      {
        "@type": "ListItem",
        position: 3,
        name: collection.nameAr,
        item: `${SITE_URL}/collections/${collection.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
      <h1 data-reveal className="text-center text-3xl font-bold">
        {collection.nameAr}
      </h1>
      <p dir="ltr" className="mt-1 text-center text-sm text-burgundy/85">
        {collection.nameEn}
      </p>
      <p className="mt-3 text-center">{collection.blurb}</p>

      <nav aria-label="التنقل بين الأقسام" className="mb-8 mt-6 flex flex-wrap justify-center gap-2">
        {allCollections.map((item) => {
          const isCurrent = item.slug === slug;
          return (
            <Link
              key={item.slug}
              href={`/collections/${item.slug}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                isCurrent
                  ? "border-gold bg-burgundy font-bold text-cream"
                  : "border-chocolate/30 bg-beige/70 text-burgundy hover:bg-chocolate hover:text-cream"
              }`}
            >
              {item.nameAr}
            </Link>
          );
        })}
      </nav>

      <ProductGrid products={products} />
    </div>
  );
}
