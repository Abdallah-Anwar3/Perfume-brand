// Keep pack sizes like "9 × 10 مل" and "3 × 75 مل" strictly LTR:
// numbers on the left ("9 × 10") and unit ("مل") on the right.
export default function SizeLabel({ label }) {
  if (!label) return null;
  const match = label.match(/^(\d+\s*×\s*\d+)\s*(.*)$/);
  if (!match) return label;

  const [, numbers, unit] = match;
  return (
    <span dir="ltr" className="inline-flex items-baseline gap-1">
      <span className="tabular-nums">{numbers}</span>
      {unit ? <span>{unit}</span> : null}
    </span>
  );
}
