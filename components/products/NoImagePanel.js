// Shown when a product has no photo yet: a beige panel with the name, never a broken image.
// TODO(brand): add the product photos to public/products and list them in data/products.js.
export default function NoImagePanel({ name, className = "" }) {
  return (
    <div
      className={`flex size-full items-center justify-center bg-beige p-4 text-center font-bold text-burgundy ${className}`}
    >
      {name}
    </div>
  );
}
