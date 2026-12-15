import Image from "next/image";
import Link from "next/link";
import DiscountBadge from "@/components/ui/DiscountBadge";
import PriceTag from "@/components/ui/PriceTag";

export default function ProductCard({ product }) {
  const { slug, name, price, oldPrice, images } = product;

  return (
    <Link href={`/products/${slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-forest/10">
        <Image
          src={images[0].thumb}
          alt={name}
          width={400}
          height={400}
          sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
          className="size-full object-cover transition duration-300 group-hover:scale-105"
        />
        <DiscountBadge
          price={price}
          oldPrice={oldPrice}
          className="absolute right-2 top-2"
        />
      </div>
      <h3 className="mt-3 font-bold">{name}</h3>
      <PriceTag price={price} oldPrice={oldPrice} />
    </Link>
  );
}
