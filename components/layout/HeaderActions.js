"use client";

import { Heart, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";

export default function HeaderActions() {
  const { cartCount, openCart, openSearch, favoritesCount } = useStore();

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={openSearch}
        aria-label="بحث عن عطر"
        title="بحث عن عطر (Ctrl+K)"
        className="flex size-10 items-center justify-center rounded-full text-gold transition hover:bg-chocolate/50 hover:text-cream"
      >
        <Search className="size-5" aria-hidden="true" />
      </button>

      <Link
        href="/products?favorites=1"
        aria-label={favoritesCount > 0 ? `المفضلة (${favoritesCount})` : "المفضلة"}
        title="المفضلة"
        className="relative flex size-10 items-center justify-center rounded-full text-gold transition hover:bg-chocolate/50 hover:text-cream"
      >
        <Heart className="size-5" aria-hidden="true" />
        {favoritesCount > 0 && (
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-cream px-1 text-[10px] font-extrabold leading-4 text-burgundy tabular-nums">
            {favoritesCount}
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={openCart}
        aria-label={cartCount > 0 ? `سلة الطلب (${cartCount})` : "سلة الطلب"}
        title="سلة الطلب"
        className="relative flex size-10 items-center justify-center rounded-full text-gold transition hover:bg-chocolate/50 hover:text-cream"
      >
        <ShoppingBag className="size-5" aria-hidden="true" />
        {cartCount > 0 && (
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-extrabold leading-4 text-chocolate tabular-nums">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
}
