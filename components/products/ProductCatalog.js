"use client";

import { useMemo, useState } from "react";
import CategoryFilter from "@/components/products/CategoryFilter";
import ProductGrid from "@/components/products/ProductGrid";
import { getStartingPrice } from "@/lib/products";

const ALL = "الكل";
const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "featured", label: "المميز أولًا" },
  { value: "price-asc", label: "السعر: من الأقل" },
  { value: "price-desc", label: "السعر: من الأعلى" },
];

export default function ProductCatalog({
  products,
  categories,
  initialCategory,
  families = [],
  initialFamily,
}) {
  const [selected, setSelected] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : ALL,
  );
  const [family, setFamily] = useState(
    initialFamily && families.includes(initialFamily) ? initialFamily : ALL,
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visible = useMemo(() => {
    const term = query.trim();
    let list = products.filter((product) => selected === ALL || product.category === selected);
    if (family !== ALL) list = list.filter((product) => product.family === family);

    if (term) {
      list = list.filter((product) =>
        [
          product.name,
          product.description,
          ...(product.notes?.top ?? []),
          ...(product.notes?.heart ?? []),
          ...(product.notes?.base ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .includes(term),
      );
    }

    if (sort === "price-asc") {
      return [...list].sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    }
    return [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
  }, [products, selected, family, query, sort]);

  const shown = visible.slice(0, visibleCount);

  function update(run) {
    run();
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <CategoryFilter
        categories={[ALL, ...categories]}
        selected={selected}
        onSelect={(category) => update(() => setSelected(category))}
      />

      {families.length > 0 && (
        <div
          role="group"
          aria-label="تصفية حسب العائلة العطرية"
          className="-mt-4 mb-8 flex flex-wrap justify-center gap-2"
        >
          {[ALL, ...families].map((item) => {
            const isSelected = item === family;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isSelected}
                onClick={() => update(() => setFamily(item))}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  isSelected
                    ? "border-gold bg-burgundy font-bold text-cream"
                    : "border-chocolate/40 hover:bg-chocolate hover:text-cream"
                }`}
              >
                {item === ALL ? "كل العائلات" : item}
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex-1">
          <span className="sr-only">ابحث عن عطر</span>
          <input
            type="search"
            value={query}
            onChange={(event) => update(() => setQuery(event.target.value))}
            placeholder="ابحث باسم العطر أو النوتة"
            className="w-full rounded-full border border-chocolate/30 bg-white px-5 py-2.5 text-base"
          />
        </label>
        <div className="flex items-center gap-3">
          <span className="text-sm text-burgundy/85">{visible.length} منتج</span>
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
          <p className="text-lg font-bold">لا توجد عطور مطابقة</p>
          <p className="mt-2">جرّب فلتر آخر أو كلمة بحث مختلفة.</p>
          <button
            type="button"
            onClick={() =>
              update(() => {
                setSelected(ALL);
                setFamily(ALL);
                setQuery("");
              })
            }
            className="mt-6 rounded-full border border-gold bg-burgundy px-6 py-2.5 font-bold text-cream transition hover:bg-chocolate"
          >
            امسح الفلتر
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
                عرض المزيد
              </button>
            </p>
          )}
        </>
      )}
    </>
  );
}
