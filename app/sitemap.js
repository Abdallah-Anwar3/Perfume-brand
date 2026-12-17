export const dynamic = "force-static";

import { getCollections } from "@/lib/collections";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  const lastModified = new Date();
  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/collections", priority: 0.8, changeFrequency: "weekly" },
    ...getCollections().map(({ slug }) => ({
      path: `/collections/${slug}`,
      priority: 0.8,
      changeFrequency: "weekly",
    })),
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/shipping", priority: 0.4, changeFrequency: "monthly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...getAllProducts().map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
  ];
}
