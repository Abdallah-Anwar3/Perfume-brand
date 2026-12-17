import Link from "next/link";
import { notFound } from "next/navigation";
import FragrancePyramid from "@/components/products/FragrancePyramid";
import ProductGallery from "@/components/products/ProductGallery";
import ProductPurchase from "@/components/products/ProductPurchase";
import RelatedProducts from "@/components/products/RelatedProducts";
import { getCollectionBySlug } from "@/lib/collections";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { PAYMENT_NOTE, SHIPPING_NOTE, SITE_NAME, SITE_URL } from "@/lib/site";

const SUMMARY_CLASS = "cursor-pointer font-bold";

export function generateStaticParams() {
  return getAllProducts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const image = product.images?.[0]?.full;
  const title = product.nameEn ? `${product.name} — ${product.nameEn}` : product.name;

  return {
    title,
    description: product.description || undefined,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title,
      description: product.description || undefined,
      url: `/products/${product.slug}`,
      ...(image ? { images: [{ url: image, alt: title }] } : {}),
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const { name, nameEn, description, images, concentration, notes, family } = product;
  const collection = getCollectionBySlug(product.collection);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: nameEn || name,
    ...(nameEn ? { alternateName: name } : {}),
    description: description || undefined,
    image: (images ?? []).map((image) => `${SITE_URL}${image.full}`),
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: (product.sizes ?? []).map((variant) => ({
      "@type": "Offer",
      ...(variant.label ? { name: variant.label } : {}),
      price: variant.price,
      priceCurrency: "EGP",
      availability: variant.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/products/${product.slug}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "المنتجات", item: `${SITE_URL}/products` },
      ...(collection
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: collection.nameAr,
              item: `${SITE_URL}/collections/${collection.slug}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name,
              item: `${SITE_URL}/products/${product.slug}`,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 3,
              name,
              item: `${SITE_URL}/products/${product.slug}`,
            },
          ]),
    ],
  };

  return (
    <>
      <nav
        aria-label="مسار التنقل"
        className="mx-auto max-w-6xl px-4 pt-6 text-sm text-burgundy/85"
      >
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <Link href="/products" className="transition hover:text-burgundy">
          المنتجات
        </Link>
        {collection && (
          <>
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <Link
              href={`/collections/${collection.slug}`}
              className="transition hover:text-burgundy"
            >
              {collection.nameAr}
            </Link>
          </>
        )}
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-burgundy">{name}</span>
      </nav>
      <article className="mx-auto grid max-w-6xl gap-8 px-4 py-6 pb-28 md:grid-cols-2 md:pb-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div data-reveal className="min-w-0 md:col-start-1">
          <ProductGallery key={slug} images={images} name={name} />
        </div>
        <div className="min-w-0 md:sticky md:top-24 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
          {(collection || family) && (
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs">
              {collection && (
                <Link
                  href={`/collections/${collection.slug}`}
                  className="rounded-full border border-gold/60 bg-beige px-3 py-0.5 font-bold text-burgundy transition hover:bg-burgundy hover:text-cream"
                >
                  قسم {collection.nameAr}
                </Link>
              )}
              {family && (
                <Link
                  href={`/products?family=${encodeURIComponent(family)}`}
                  className="rounded-full border border-chocolate/25 bg-cream px-3 py-0.5 font-medium text-burgundy transition hover:bg-chocolate hover:text-cream"
                >
                  {family}
                </Link>
              )}
            </div>
          )}
          <h1 className="text-3xl font-bold">{name}</h1>
          {nameEn && (
            <p dir="ltr" className="mt-1 mb-3 text-right text-sm font-medium text-burgundy/75">
              {nameEn}
            </p>
          )}
          <ProductPurchase product={product} />
        </div>
        <div data-reveal className="min-w-0 space-y-4 md:col-start-1">
          <FragrancePyramid notes={notes} concentration={concentration} />
          <div className="grid gap-3">
            {description ? (
              <details open className="rounded-xl border border-chocolate/20 bg-beige p-4">
                <summary className={SUMMARY_CLASS}>الوصف</summary>
                <p className="mt-3 whitespace-pre-line leading-loose">{description}</p>
              </details>
            ) : null}
            <details className="rounded-xl border border-chocolate/20 bg-beige p-4">
              <summary className={SUMMARY_CLASS}>الشحن والدفع</summary>
              <ul className="mt-3 list-inside list-disc leading-loose">
                <li>{SHIPPING_NOTE}</li>
                <li>{PAYMENT_NOTE}</li>
              </ul>
            </details>
          </div>
        </div>
      </article>
      <RelatedProducts product={product} />
    </>
  );
}
