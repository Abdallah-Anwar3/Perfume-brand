import { COLLECTIONS } from "@/data/collections";
import { getAllProducts } from "@/lib/products";

export function getCollections() {
  return COLLECTIONS;
}

export function getCollectionBySlug(slug) {
  return COLLECTIONS.find((collection) => collection.slug === slug);
}

export function getProductsByCollection(slug) {
  return getAllProducts().filter((product) => product.collection === slug);
}
