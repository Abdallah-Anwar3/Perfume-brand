"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";

export function CardFavoriteButton({ slug, name }) {
  const { isFavorite, toggleFavorite } = useStore();
  const saved = isFavorite(slug);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? `إزالة ${name} من المفضلة` : `حفظ ${name} في المفضلة`}
      title={saved ? "إزالة من المفضلة" : "حفظ في المفضلة"}
      className={`absolute bottom-2 left-2 z-10 flex size-8 items-center justify-center rounded-full border shadow-xs transition ${
        saved
          ? "border-gold bg-burgundy text-cream"
          : "border-chocolate/15 bg-cream/90 text-burgundy hover:bg-burgundy hover:text-cream"
      }`}
    >
      <Heart className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
    </button>
  );
}

export function CardAddToBagButton({ product, variant }) {
  const { addToCart } = useStore();

  return (
    <button
      type="button"
      onClick={() => addToCart(product, variant, 1)}
      aria-label={`أضف ${product.name} إلى السلة`}
      title="أضف إلى السلة"
      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-burgundy/40 bg-cream text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream sm:size-10"
    >
      <ShoppingBag className="size-4" aria-hidden="true" />
    </button>
  );
}
