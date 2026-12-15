// TODO(brand): replace both sample products with the real catalogue.
// Each size carries its own price and stock state.
export const products = [
  {
    slug: "sample-oud",
    name: "عطر تجريبي بالعود",
    category: "رجالي", // رجالي | حريمي | يونيسكس
    concentration: "EDP", // EDP | EDT | EXTRAIT | PARFUM
    description:
      "منتج تجريبي لعرض شكل الصفحة. رائحة دافئة بلمسات من العود والعنبر، مناسبة للمساء والمناسبات.",
    notes: { top: ["برغموت", "فلفل وردي"], heart: ["عود", "ورد"], base: ["عنبر", "مسك"] },
    featured: true,
    sizes: [
      { ml: 50, price: 550, oldPrice: 650, inStock: true },
      { ml: 100, price: 850, oldPrice: 1000, inStock: true },
    ],
    images: [
      { full: "/products/sample-oud-1-full.webp", thumb: "/products/sample-oud-1-thumb.webp" },
      { full: "/products/sample-oud-2-full.webp", thumb: "/products/sample-oud-2-thumb.webp" },
    ],
  },
  {
    slug: "sample-floral",
    name: "عطر تجريبي بالزهور",
    category: "حريمي",
    concentration: "EDT",
    description:
      "منتج تجريبي لعرض شكل الصفحة. رائحة خفيفة بلمسات من الياسمين والمسك، مناسبة للاستخدام اليومي.",
    notes: { top: ["ياسمين"], heart: ["فريزيا", "مسك أبيض"], base: ["خشب الصندل"] },
    featured: true,
    sizes: [
      { ml: 30, price: 420, oldPrice: null, inStock: true },
      { ml: 50, price: 650, oldPrice: null, inStock: true },
    ],
    images: [
      { full: "/products/sample-floral-1-full.webp", thumb: "/products/sample-floral-1-thumb.webp" },
      { full: "/products/sample-floral-2-full.webp", thumb: "/products/sample-floral-2-thumb.webp" },
    ],
  },
];
