import { notFound } from "next/navigation";
import ProductGallery from "@/components/products/ProductGallery";
import DiscountBadge from "@/components/ui/DiscountBadge";
import PriceTag from "@/components/ui/PriceTag";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { buildProductMessage } from "@/lib/whatsapp";

export function generateStaticParams() {
  return getAllProducts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const { name, price, oldPrice, description, images } = product;

  return (
    <article className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <ProductGallery key={slug} images={images} name={name} />
      <div>
        <h1 className="mb-4 text-3xl font-bold">{name}</h1>
        <PriceTag price={price} oldPrice={oldPrice} size="lg" />
        <DiscountBadge price={price} oldPrice={oldPrice} className="mt-3" />
        <p className="my-6 text-lg leading-loose">{description}</p>
        <WhatsAppButton
          message={buildProductMessage(product)}
          className="w-full sm:w-auto"
        >
          اطلب على واتساب
        </WhatsAppButton>
      </div>
    </article>
  );
}
