import { products } from "@/data/products";

export const CONCENTRATION_LABELS = {
  EDP: "أو دو بارفان",
  EDT: "أو دو تواليت",
  EXTRAIT: "إكستريه",
  PARFUM: "بارفان",
};

export function formatPrice(value) {
  return `${value.toLocaleString("en-US")} ج.م`;
}

export function getDiscountPercent({ price, oldPrice }) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function getVariants(product) {
  return product.sizes ?? [];
}

export function getVariant(product, ml) {
  const variants = getVariants(product);
  return variants.find((variant) => variant.ml === ml) ?? variants[0];
}

export function getDefaultVariant(product) {
  const variants = getVariants(product);
  return variants.find((variant) => variant.inStock) ?? variants[0];
}

export function getStartingPrice(product) {
  const prices = getVariants(product).map((variant) => variant.price);
  return prices.length ? Math.min(...prices) : 0;
}

export function getSizeRange(product) {
  const sizes = getVariants(product)
    .map((variant) => variant.ml)
    .filter(Number.isFinite);
  if (sizes.length === 0) return "";
  if (sizes.length === 1) return `${sizes[0]} مل`;
  return `${Math.min(...sizes)}–${Math.max(...sizes)} مل`;
}

export function isInStock(product) {
  return getVariants(product).some((variant) => variant.inStock);
}

export function getConcentrationLabel(concentration) {
  return CONCENTRATION_LABELS[concentration] ?? concentration ?? "";
}

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts(count = 6) {
  return products
    .filter((product) => product.featured)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
    .slice(0, count);
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getVariantKey(variant) {
  if (!variant) return "";
  return variant.label ?? (Number.isFinite(variant.ml) ? `${variant.ml} مل` : "default");
}

export function getVariantByKey(product, key) {
  const variants = getVariants(product);
  return variants.find((variant) => getVariantKey(variant) === key) ?? getDefaultVariant(product);
}

export function getMaxDiscountPercent(product) {
  return getVariants(product).reduce(
    (max, variant) => Math.max(max, getDiscountPercent(variant)),
    0,
  );
}

export function normalizeSearchText(value) {
  if (!value) return "";
  return String(value)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

export function getAllNotes(product) {
  if (!product?.notes) return [];
  return [
    ...(product.notes.top ?? []),
    ...(product.notes.heart ?? []),
    ...(product.notes.base ?? []),
  ];
}

export function matchesProductQuery(product, query, collectionName = "") {
  const term = normalizeSearchText(query);
  if (!term) return true;

  const haystack = normalizeSearchText(
    [
      product.name,
      product.nameEn,
      product.family,
      collectionName,
      product.description,
      ...getAllNotes(product),
    ]
      .filter(Boolean)
      .join(" "),
  );

  return term.split(" ").every((word) => haystack.includes(word));
}

export function getCategories() {
  // Hidden from the UI until the sheet has a real category column (more than one value).
  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))];
  return categories.length > 1 ? categories : [];
}

export function getRelatedProducts(product, limit = 4) {
  const sourceNotes = new Set(getAllNotes(product).map(normalizeSearchText));

  return products
    .filter((item) => item.slug !== product.slug)
    .map((item) => {
      let score = 0;
      if (product.family && item.family === product.family) score += 4;
      if (product.collection && item.collection === product.collection) score += 3;
      if (sourceNotes.size > 0) {
        const shared = getAllNotes(item).filter((n) =>
          sourceNotes.has(normalizeSearchText(n)),
        ).length;
        score += Math.min(shared, 4);
      }
      if (item.featured) score += 0.5;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

// Scent families shown as filter chips on /products, in display order.
const FAMILY_ORDER = ["زهري", "خشبي", "شرقي", "عنبري", "فواكه", "مائي", "تبغي", "مسكي", "بوكس"];

export function getFamilies() {
  const present = new Set(products.map((product) => product.family).filter(Boolean));
  return FAMILY_ORDER.filter((family) => present.has(family));
}
