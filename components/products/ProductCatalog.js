"use client";

import { Heart, Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import CategoryFilter from "@/components/products/CategoryFilter";
import ProductGrid from "@/components/products/ProductGrid";
import { useStore } from "@/components/store/StoreProvider";
import {
  getMaxDiscountPercent,
  getStartingPrice,
  matchesProductQuery,
} from "@/lib/products";

const ALL = "الكل";
const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "featured", label: "الأكثر مبيعًا أولًا" },
  { value: "discount-desc", label: "الأعلى خصمًا" },
  { value: "price-asc", label: "السعر: من الأقل" },
  { value: "price-desc", label: "السعر: من الأعلى" },
];

export default function ProductCatalog(props) {
  const searchParams = useSearchParams();
  return <ProductCatalogInner key={searchParams.toString()} {...props} searchParams={searchParams} />;
}

function ProductCatalogInner({
  products,
  categories,
  collections = [],
  families = [],
  searchParams,
}) {
  const initialCategory = searchParams.get("category");
  const initialCollection = searchParams.get("collection");
  const initialFamily = searchParams.get("family");
  const initialQuery = searchParams.get("q") ?? "";
  const favoritesParam = searchParams.get("favorites");
  const initialFavoritesOnly = favoritesParam === "1" || favoritesParam === "true";

  const { favorites, favoritesCount } = useStore();
  const [selected, setSelected] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : ALL,
  );
  const [collection, setCollection] = useState(
    initialCollection && collections.some((c) => c.slug === initialCollection)
      ? initialCollection
      : ALL,
  );
  const [family, setFamily] = useState(
    initialFamily && families.includes(initialFamily) ? initialFamily : ALL,
  );
  const [favoritesOnly, setFavoritesOnly] = useState(initialFavoritesOnly);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const collectionNamesBySlug = useMemo(() => {
    const map = new Map();
    for (const col of collections) {
      map.set(col.slug, `${col.nameAr} ${col.nameEn}`);
    }
    return map;
  }, [collections]);

  const visible = useMemo(() => {
    let list = products.filter((product) => selected === ALL || product.category === selected);
    if (collection !== ALL) list = list.filter((product) => product.collection === collection);
    if (family !== ALL) list = list.filter((product) => product.family === family);
    if (favoritesOnly) list = list.filter((product) => favorites.includes(product.slug));

    if (query.trim()) {
      list = list.filter((product) =>
        matchesProductQuery(product, query, collectionNamesBySlug.get(product.collection) ?? ""),
      );
    }

    if (sort === "price-asc") {
      return [...list].sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    }
    if (sort === "discount-desc") {
      return [...list].sort((a, b) => getMaxDiscountPercent(b) - getMaxDiscountPercent(a));
    }
    return [...list].sort((a, b) => {
      const featDiff = Number(b.featured ?? false) - Number(a.featured ?? false);
      if (featDiff !== 0) return featDiff;
      return (a.featuredRank ?? 99) - (b.featuredRank ?? 99);
    });
  }, [
    products,
    selected,
    collection,
    family,
    favoritesOnly,
    favorites,
    query,
    sort,
    collectionNamesBySlug,
  ]);

  const shown = visible.slice(0, visibleCount);
  const hasActiveFilters =
    selected !== ALL ||
    collection !== ALL ||
    family !== ALL ||
    favoritesOnly ||
    Boolean(query.trim());

  function update(run) {
    run();
    setVisibleCount(PAGE_SIZE);
  }

  function clearAllFilters() {
    update(() => {
      setSelected(ALL);
      setCollection(ALL);
      setFamily(ALL);
      setFavoritesOnly(false);
      setQuery("");
    });
  }

  return (
    <>
      <CategoryFilter
        categories={[ALL, ...categories]}
        selected={selected}
        onSelect={(category) => update(() => setSelected(category))}
      />

      {collections.length > 0 && (
        <div
          role="group"
          aria-label="تصفية حسب القسم"
          className="mb-4 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            aria-pressed={collection === ALL && !favoritesOnly}
            onClick={() =>
              update(() => {
                setCollection(ALL);
                setFavoritesOnly(false);
              })
            }
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              collection === ALL && !favoritesOnly
                ? "border-gold bg-burgundy font-bold text-cream"
                : "border-chocolate/35 bg-beige/60 hover:bg-chocolate hover:text-cream"
            }`}
          >
            كل الأقسام
          </button>
          {collections.map((item) => {
            const isSelected = collection === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  update(() => {
                    setCollection(isSelected ? ALL : item.slug);
                    setFavoritesOnly(false);
                  })
                }
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  isSelected
                    ? "border-gold bg-burgundy font-bold text-cream"
                    : "border-chocolate/35 bg-beige/60 hover:bg-chocolate hover:text-cream"
                }`}
              >
                {item.nameAr}
              </button>
            );
          })}
          {(favoritesCount > 0 || favoritesOnly) && (
            <button
              type="button"
              aria-pressed={favoritesOnly}
              onClick={() => update(() => setFavoritesOnly((prev) => !prev))}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition ${
                favoritesOnly
                  ? "border-gold bg-burgundy font-bold text-cream"
                  : "border-burgundy/40 bg-cream text-burgundy hover:bg-burgundy hover:text-cream"
              }`}
            >
              <Heart className={`size-3.5 ${favoritesOnly ? "fill-current" : ""}`} aria-hidden="true" />
              المفضلة ({favoritesCount})
            </button>
          )}
        </div>
      )}

      {families.length > 0 && (
        <div
          role="group"
          aria-label="تصفية حسب العائلة العطرية"
          className="mb-8 flex flex-wrap justify-center gap-1.5"
        >
          {[ALL, ...families].map((item) => {
            const isSelected = item === family;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isSelected}
                onClick={() => update(() => setFamily(item))}
                className={`rounded-full border px-3.5 py-1 text-xs font-medium transition sm:text-sm ${
                  isSelected
                    ? "border-gold bg-chocolate font-bold text-cream"
                    : "border-chocolate/30 hover:bg-chocolate hover:text-cream"
                }`}
              >
                {item === ALL ? "كل العائلات" : item}
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-burgundy/65"
            aria-hidden="true"
          />
          <label className="block">
            <span className="sr-only">ابحث عن عطر</span>
            <input
              type="search"
              value={query}
              onChange={(event) => update(() => setQuery(event.target.value))}
              placeholder="ابحث باسم العطر (عربي أو إنجليزي) أو النوتة..."
              className="w-full rounded-full border border-chocolate/30 bg-white py-2.5 pr-11 pl-10 text-base"
            />
          </label>
          {query && (
            <button
              type="button"
              onClick={() => update(() => setQuery(""))}
              aria-label="مسح نص البحث"
              className="absolute left-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-chocolate/70 hover:bg-beige hover:text-burgundy"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-burgundy/85">{visible.length} منتج</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-burgundy underline decoration-gold underline-offset-4"
              >
                مسح الكل
              </button>
            )}
          </div>
          <label>
            <span className="sr-only">ترتيب المنتجات</span>
            <select
              value={sort}
              onChange={(event) => update(() => setSort(event.target.value))}
              className="rounded-full border border-chocolate/30 bg-white px-4 py-2.5 text-sm"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mx-auto max-w-md rounded-2xl border border-gold bg-beige px-6 py-12 text-center">
          <p className="text-lg font-bold">
            {favoritesOnly ? "لم تحفظ أي عطور في المفضلة بعد" : "لا توجد عطور مطابقة"}
          </p>
          <p className="mt-2 text-sm text-burgundy/80">
            {favoritesOnly
              ? "اضغط على أيقونة القلب على أي عطر يعجبك لحفظه هنا والرجوع إليه بسهولة."
              : "جرّب فلتر آخر أو كلمة بحث مختلفة."}
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-6 rounded-full border border-gold bg-burgundy px-6 py-2.5 font-bold text-cream transition hover:bg-chocolate"
          >
            عرض كل العطور
          </button>
        </div>
      ) : (
        <>
          <ProductGrid products={shown} />
          {visible.length > shown.length && (
            <p className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="rounded-full border border-chocolate px-6 py-2.5 font-bold transition hover:bg-chocolate hover:text-cream"
              >
                عرض المزيد ({visible.length - shown.length} متبقي)
              </button>
            </p>
          )}
        </>
      )}
    </>
  );
}
