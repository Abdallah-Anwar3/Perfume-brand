import { products } from "@/data/products";

export function formatPrice(value) {
  return `${value.toLocaleString("en-US")} ج.م`;
}

export function getDiscountPercent({ price, oldPrice }) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts(count = 6) {
  return products.slice(0, count);
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getCategories() {
  return [...new Set(products.map((product) => product.category))];
}
