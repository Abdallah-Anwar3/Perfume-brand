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
import { PAYMENT_NOTE, SHIPPING_NOTE, SITE_NAME, SITE_URL } from "@/lib/site";

const SUMMARY_CLASS = "cursor-pointer font-bold";
const NOTE_ROWS = [
  { key: "top", label: "النوتات العليا" },
  { key: "heart", label: "نوتات القلب" },
  { key: "base", label: "النوتات الأساسية" },
];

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
  const hasNotes = Boolean(concentration || NOTE_ROWS.some(({ key }) => notes?.[key]?.length));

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
      ...(variant.label ? { name: variant.label } : {}),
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
      <div data-reveal className="min-w-0 md:col-start-1">
        <ProductGallery key={slug} images={images} name={name} />
      </div>
      <div className="min-w-0 md:sticky md:top-24 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
        <h1 className="mb-2 text-3xl font-bold">{name}</h1>
        {category && <p className="mb-4 text-sm text-burgundy/85">{category}</p>}
        <ProductPurchase product={product} />
      </div>
      <div data-reveal className="min-w-0 md:col-start-1">
        <div className="grid gap-3">
          {description ? (
            <details open className="rounded-xl border border-chocolate/20 bg-beige p-4">
              <summary className={SUMMARY_CLASS}>الوصف</summary>
              <p className="mt-3 whitespace-pre-line leading-loose">{description}</p>
            </details>
          ) : null}
          {hasNotes ? (
            <details className="rounded-xl border border-chocolate/20 bg-beige p-4">
              <summary className={SUMMARY_CLASS}>النوتات العطرية</summary>
              <dl className="mt-3 grid gap-2 leading-loose">
                {concentration && (
                  <div className="flex gap-3">
                    <dt className="font-bold">التركيز</dt>
                    <dd>{getConcentrationLabel(concentration)}</dd>
                  </div>
                )}
                {NOTE_ROWS.map(({ key, label }) =>
                  notes?.[key]?.length ? (
                    <div key={key} className="flex gap-3">
                      <dt className="font-bold">{label}</dt>
                      <dd>{notes[key].join("، ")}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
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
