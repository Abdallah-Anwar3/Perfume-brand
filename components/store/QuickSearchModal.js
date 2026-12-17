"use client";

import { ArrowLeft, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useStore } from "@/components/store/StoreProvider";
import { getCollectionBySlug } from "@/lib/collections";
import { BLUR_PLACEHOLDER } from "@/lib/images";
import {
  formatPrice,
  getAllProducts,
  getDefaultVariant,
  matchesProductQuery,
} from "@/lib/products";

const QUICK_NOTES = ["عود", "فانيليا", "توباكو", "مسك", "زعفران", "برغموت", "ورد", "عنبر"];

export default function QuickSearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const router = useRouter();
  const allProducts = useMemo(() => getAllProducts(), []);

  useEffect(() => {
    if (!isSearchOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => inputRef.current?.focus(), 20);

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return allProducts.filter((p) => p.featured).slice(0, 6);
    }
    return allProducts
      .filter((product) => {
        const col = getCollectionBySlug(product.collection);
        return matchesProductQuery(product, trimmed, col?.nameAr ?? "");
      })
      .slice(0, 8);
  }, [allProducts, query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-14 sm:pt-20" role="dialog" aria-modal="true" aria-label="البحث عن عطر">
      <button
        type="button"
        aria-label="إغلاق البحث"
        tabIndex={-1}
        onClick={closeSearch}
        className="drawer-backdrop absolute inset-0 bg-chocolate/65 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-gold/60 bg-cream text-burgundy shadow-2xl">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b border-chocolate/15 bg-white px-4 py-3">
          <Search className="size-5 shrink-0 text-burgundy/75" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث باسم العطر بالعربي أو الإنجليزي أو النوتة..."
            className="w-full bg-transparent py-1 text-base text-burgundy outline-none placeholder:text-chocolate/55"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="مسح البحث"
              className="rounded-full p-1 text-chocolate/70 hover:bg-beige hover:text-burgundy"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="إغلاق البحث"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-burgundy transition hover:bg-beige"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[70vh] overflow-y-auto p-4">
          <div className="mb-4">
            <p className="mb-2 text-xs font-bold text-burgundy/75">نوتات شائعة</p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_NOTES.map((note) => (
                <button
                  key={note}
                  type="button"
                  onClick={() => setQuery(note)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    query.trim() === note
                      ? "border-gold bg-burgundy font-bold text-cream"
                      : "border-chocolate/25 bg-beige text-burgundy hover:bg-burgundy hover:text-cream"
                  }`}
                >
                  {note}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-2 text-xs font-bold text-burgundy/75">
            {query.trim() ? `النتائج (${results.length})` : "الأكثر مبيعًا"}
          </p>

          {results.length === 0 ? (
            <div className="rounded-xl bg-beige px-4 py-8 text-center">
              <p className="font-bold">لم نجد عطرًا مطابقًا لـ &quot;{query}&quot;</p>
              <p className="mt-1 text-sm text-burgundy/80">
                جرّب البحث باسم مختلف أو بنوتة مثل عود، فانيليا، توباكو، أو مسك.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-chocolate/10">
              {results.map((product) => {
                const variant = getDefaultVariant(product);
                const image = product.images?.[0];
                const col = getCollectionBySlug(product.collection);

                return (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-beige"
                    >
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">
                        {image && (
                          <Image
                            src={image.thumb}
                            alt={product.name}
                            fill
                            placeholder="blur"
                            blurDataURL={BLUR_PLACEHOLDER}
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-heading text-sm font-bold">{product.name}</p>
                        <p className="truncate text-xs text-burgundy/75">
                          {col?.nameAr}
                          {product.family ? ` · ${product.family}` : ""}
                          {product.nameEn ? ` · ${product.nameEn}` : ""}
                        </p>
                      </div>
                      {variant && (
                        <span className="shrink-0 text-sm font-bold tabular-nums text-burgundy [unicode-bidi:isolate]">
                          {formatPrice(variant.price)}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {query.trim() && results.length > 0 && (
            <div className="mt-3 border-t border-chocolate/10 pt-3 text-center">
              <Link
                href={`/products?q=${encodeURIComponent(query.trim())}`}
                onClick={closeSearch}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-burgundy underline decoration-gold decoration-2 underline-offset-4"
              >
                عرض كل نتائج البحث
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
