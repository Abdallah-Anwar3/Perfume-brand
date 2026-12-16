// A label like "9 × 10 مل" inside RTL text is reordered by bidi and reads "10 × 9".
// Labels with × are isolated as one LTR block, so the screen shows "9 × 10 مل" left to right.
export default function SizeLabel({ label }) {
  if (!label) return null;
  if (!label.includes("×")) return label;

  return (
    <span dir="ltr" className="inline-block">
      {label}
    </span>
  );
}
