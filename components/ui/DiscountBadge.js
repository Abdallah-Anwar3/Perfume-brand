import { getDiscountPercent } from "@/lib/products";

export default function DiscountBadge({ price, oldPrice, className = "" }) {
  const percent = getDiscountPercent({ price, oldPrice });
  if (!percent) return null;

  return (
    <span
      className={`inline-block rounded-full bg-burgundy px-3 py-1 text-sm font-bold text-cream ${className}`}
    >
      خصم {percent}%
    </span>
  );
}
