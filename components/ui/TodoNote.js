export default function TodoNote({ children }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-brass-ink p-4 font-bold text-brass-ink">
      TODO(brand): {children}
    </p>
  );
}
