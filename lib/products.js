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

export function getCategories() {
  // Hidden from the UI until the sheet has a real category column (more than one value).
  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))];
  return categories.length > 1 ? categories : [];
}

export function getRelatedProducts(product, limit = 4) {
  const sameCategory = products.filter(
    (item) => item.slug !== product.slug && item.category === product.category,
  );
  const rest = products.filter(
    (item) => item.slug !== product.slug && item.category !== product.category,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}

// Scent families shown as filter chips on /products, in display order.
const FAMILY_ORDER = ["زهري", "خشبي", "شرقي", "عنبري", "فواكه", "مائي", "تبغي", "مسكي"];

export function getFamilies() {
  const present = new Set(products.map((product) => product.family).filter(Boolean));
  return FAMILY_ORDER.filter((family) => present.has(family));
}
