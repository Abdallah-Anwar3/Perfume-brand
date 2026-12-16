import { formatPrice, getDiscountPercent } from "@/lib/products";

const SIZES = {
  sm: "text-lg",
  lg: "text-3xl",
};

// New price on the right (first in RTL), old price beside it on the same baseline.
// The old price is 0.6em of the new one, never below 12px, in the same font. If the row
// is too narrow the old price wraps under the new one instead of overlapping it.
export default function PriceTag({ price, oldPrice, size = "sm" }) {
  const hasDiscount = getDiscountPercent({ price, oldPrice }) > 0;

  return (
    <p
      className={`flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums ${SIZES[size]}`}
    >
      <span className="whitespace-nowrap font-bold text-burgundy [unicode-bidi:isolate]">
        {formatPrice(price)}
      </span>
      {hasDiscount && (
        <del className="whitespace-nowrap text-[max(0.75rem,0.6em)] font-normal text-chocolate/70 [unicode-bidi:isolate]">
          <span className="sr-only">السعر قبل الخصم </span>
          {formatPrice(oldPrice)}
        </del>
      )}
    </p>
  );
}
