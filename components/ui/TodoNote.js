// Dev-only reminder. Never rendered in the production build.
export default function TodoNote({ children }) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <p className="rounded-xl border-2 border-dashed border-burgundy p-4 font-bold text-burgundy">
      TODO(brand): {children}
    </p>
  );
}
