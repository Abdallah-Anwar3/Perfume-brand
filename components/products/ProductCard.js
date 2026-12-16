import Image from "next/image";
import Link from "next/link";
import DiscountBadge from "@/components/ui/DiscountBadge";
import NoImagePanel from "@/components/products/NoImagePanel";
import PriceTag from "@/components/ui/PriceTag";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SizeLabel from "@/components/ui/SizeLabel";
import { BLUR_PLACEHOLDER } from "@/lib/images";
import { getCollectionBySlug } from "@/lib/collections";
import { getDefaultVariant, getVariants } from "@/lib/products";
import { getFacebookPageUrl } from "@/lib/site";
import { buildProductMessage } from "@/lib/whatsapp";

export default function ProductCard({ product }) {
  const { slug, name, images } = product;
  const variant = getDefaultVariant(product);
  const variantCount = getVariants(product).length;
  const image = images?.[0];
  const sizeLabel = variant?.label ?? (Number.isFinite(variant?.ml) ? `${variant.ml} مل` : "");
  const moreSizes = variantCount > 1 ? ` · + ${variantCount - 1} أحجام` : "";
  const facebookUrl = getFacebookPageUrl();
  const collection = getCollectionBySlug(product.collection);

  return (
    <article className="group flex h-full flex-col rounded-2xl bg-beige p-3 shadow-sm transition duration-300 hover:-translate-y-[3px] hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link href={`/products/${slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
          {image ? (
            <Image
              src={image.thumb}
              alt={name}
              fill
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDER}
              sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 45vw"
              className="object-cover transition duration-300 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <NoImagePanel name={name} />
          )}
          {collection && (
            <span className="absolute left-2 top-2 rounded-full bg-cream px-2.5 py-0.5 text-xs font-bold text-burgundy">
              {collection.nameAr}
            </span>
          )}
          {variant && (
            <DiscountBadge
              price={variant.price}
              oldPrice={variant.oldPrice}
              className="absolute right-2 top-2"
            />
          )}
        </div>
        <h3 className="mt-3 text-sm font-semibold leading-snug">{name}</h3>
      </Link>

      <div className="mt-2 flex flex-1 flex-col justify-end">
        {variant ? (
          <>
            <PriceTag price={variant.price} oldPrice={variant.oldPrice} />
            {(sizeLabel || moreSizes) && (
              <p className="mt-1 text-xs text-burgundy/85">
                <SizeLabel label={sizeLabel} />
                {moreSizes}
              </p>
            )}
            <WhatsAppButton
              message={buildProductMessage(product, variant)}
              source={`card:${slug}`}
              size="sm"
              className="mt-3 w-full"
            >
              {/* Two columns on a phone leave no room for the full label. */}
              <span className="sm:hidden">اطلب الآن</span>
              <span className="hidden sm:inline">اطلب على واتساب</span>
            </WhatsAppButton>
          </>
        ) : (
          <p className="font-bold text-burgundy">السعر عند الطلب</p>
        )}
        {facebookUrl && (
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center text-xs text-burgundy/85 underline decoration-gold underline-offset-4"
          >
            أو على فيسبوك
          </a>
        )}
      </div>
    </article>
  );
}
