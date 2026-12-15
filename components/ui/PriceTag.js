import { formatPrice, getDiscountPercent } from "@/lib/products";

const SIZES = {
  sm: { price: "text-lg", old: "text-sm" },
  lg: { price: "text-3xl", old: "text-lg" },
};

export default function PriceTag({ price, oldPrice, size = "sm" }) {
  const hasDiscount = getDiscountPercent({ price, oldPrice }) > 0;

  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      <span className={`font-bold text-burgundy ${SIZES[size].price}`}>
        {formatPrice(price)}
      </span>
      {hasDiscount && (
        <del className={`text-burgundy/85 ${SIZES[size].old}`}>
          {formatPrice(oldPrice)}
        </del>
      )}
    </p>
  );
}
