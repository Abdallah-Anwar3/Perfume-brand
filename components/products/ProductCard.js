import Image from "next/image";
import Link from "next/link";
import DiscountBadge from "@/components/ui/DiscountBadge";
import {
  formatPrice,
  getDefaultVariant,
  getSizeRange,
  getStartingPrice,
} from "@/lib/products";

export default function ProductCard({ product }) {
  const { slug, name, images } = product;
  const variant = getDefaultVariant(product);
  const startingPrice = getStartingPrice(product);
  const image = images?.[0] ?? { full: "/hero.webp", thumb: "/hero.webp" };
  const sizeRange = getSizeRange(product);

  return (
    <Link href={`/products/${slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-forest/10">
        <Image
          src={image.thumb}
          alt={name}
          width={400}
          height={400}
          sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
          className="size-full object-cover transition duration-300 group-hover:scale-105"
        />
        {variant && (
          <DiscountBadge
            price={variant.price}
            oldPrice={variant.oldPrice}
            className="absolute right-2 top-2"
          />
        )}
      </div>
      <h3 className="mt-3 font-bold">{name}</h3>
      {sizeRange && <p className="mt-1 text-sm text-deep/70">{sizeRange}</p>}
      <p className="mt-1 font-bold text-brass-ink">
        {startingPrice > 0 ? `يبدأ من ${formatPrice(startingPrice)}` : "السعر عند الطلب"}
      </p>
    </Link>
  );
}
