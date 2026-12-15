export default function TodoNote({ children }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-burgundy p-4 font-bold text-burgundy">
      TODO(brand): {children}
    </p>
  );
}
