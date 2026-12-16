import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/products/ProductGallery";
import ProductPurchase from "@/components/products/ProductPurchase";
import RelatedProducts from "@/components/products/RelatedProducts";
import {
  getAllProducts,
  getConcentrationLabel,
  getProductBySlug,
} from "@/lib/products";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllProducts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const image = product.images?.[0]?.full;
  const title = product.nameEn || product.name;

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

  const { name, description, images, concentration, notes, category } = product;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn || name,
    ...(product.nameEn ? { alternateName: name } : {}),
    description: description || undefined,
    category,
    image: (images ?? []).map((image) => `${SITE_URL}${image.full}`),
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: (product.sizes ?? []).map((variant) => ({
      "@type": "Offer",
      ...(Number.isFinite(variant.ml) ? { name: `${variant.ml} مل` } : {}),
      price: variant.price,
      priceCurrency: "EGP",
      availability: variant.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/products/${product.slug}`,
    })),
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
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-burgundy">{product.nameEn || name}</span>
      </nav>
      <article className="mx-auto grid max-w-6xl gap-8 px-4 py-6 pb-28 md:grid-cols-2 md:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductGallery key={slug} images={images} name={name} />
      <div>
        <h1 className="mb-2 text-3xl font-bold">{name}</h1>
        {category && <p className="mb-4 text-sm text-burgundy/85">{category}</p>}
        <ProductPurchase product={product} />
        {description ? (
          <p className="my-6 whitespace-pre-line text-lg leading-loose">{description}</p>
        ) : null}
        {(concentration || notes) && (
          <dl className="grid gap-3 border-t border-chocolate/20 pt-6 text-lg">
            {concentration && (
              <div className="flex gap-3">
                <dt className="font-bold">التركيز</dt>
                <dd>{getConcentrationLabel(concentration)}</dd>
              </div>
            )}
            {notes?.top?.length ? (
              <div className="flex gap-3">
                <dt className="font-bold">النوتات العليا</dt>
                <dd>{notes.top.join("، ")}</dd>
              </div>
            ) : null}
            {notes?.heart?.length ? (
              <div className="flex gap-3">
                <dt className="font-bold">نوتات القلب</dt>
                <dd>{notes.heart.join("، ")}</dd>
              </div>
            ) : null}
            {notes?.base?.length ? (
              <div className="flex gap-3">
                <dt className="font-bold">النوتات الأساسية</dt>
                <dd>{notes.base.join("، ")}</dd>
              </div>
            ) : null}
          </dl>
        )}
      </div>
      </article>
      <RelatedProducts product={product} />
    </>
  );
}
