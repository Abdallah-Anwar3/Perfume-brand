import ProductCard from "@/components/products/ProductCard";

const GRID_CLASSES = {
  default: "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4",
  three: "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3",
};

export default function ProductGrid({ products, columns = "default" }) {
  return (
    <ul className={GRID_CLASSES[columns] ?? GRID_CLASSES.default}>
      {products.map((product, index) => (
        <li
          key={product.slug}
          data-reveal
          style={{ "--reveal-delay": `${(index % 4) * 55}ms` }}
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
