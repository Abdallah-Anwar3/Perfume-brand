// Isolate numeric expressions like "9 × 10" as LTR while keeping Arabic unit ("مل") in RTL flow.
export default function SizeLabel({ label }) {
  if (!label) return null;
  const match = label.match(/^(\d+\s*×\s*\d+)\s*(.*)$/);
  if (!match) return label;

  const [, numbers, unit] = match;
  return (
    <span className="inline-flex items-baseline gap-1">
      <span dir="ltr" className="inline-block tabular-nums">
        {numbers}
      </span>
      {unit ? <span>{unit}</span> : null}
    </span>
  );
}
