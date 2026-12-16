import ProductCard from "@/components/products/ProductCard";

export default function ProductGrid({ products }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <li
          key={product.slug}
          data-reveal
          style={{ "--reveal-delay": `${(index % 4) * 75}ms` }}
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
