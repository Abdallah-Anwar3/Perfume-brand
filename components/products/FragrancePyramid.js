import { Flower2, Sparkles, Trees } from "lucide-react";
import Link from "next/link";
import { getConcentrationLabel } from "@/lib/products";

const TIERS = [
  { key: "top", label: "مقدمة العطر", hint: "الانطباع الأول", Icon: Sparkles },
  { key: "heart", label: "قلب العطر", hint: "روح العطر", Icon: Flower2 },
  { key: "base", label: "قاعدة العطر", hint: "الثبات والأثر", Icon: Trees },
];

export default function FragrancePyramid({ notes, concentration }) {
  const activeTiers = TIERS.filter(({ key }) => notes?.[key]?.length > 0);
  if (!activeTiers.length && !concentration) return null;

  return (
    <section
      aria-label="الهرم العطري"
      className="rounded-2xl border border-gold/50 bg-beige p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">الهرم العطري</h2>
        {concentration && (
          <span className="rounded-full border border-chocolate/20 bg-cream px-3 py-0.5 text-xs font-bold text-burgundy">
            {getConcentrationLabel(concentration)}
          </span>
        )}
      </div>
      <div className="grid gap-3.5">
        {activeTiers.map(({ key, label, hint, Icon }) => (
          <div
            key={key}
            className="rounded-xl border border-chocolate/10 bg-cream/85 p-3.5"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon className="size-4 shrink-0 text-burgundy" aria-hidden="true" />
                <span className="font-heading text-sm font-bold text-burgundy">{label}</span>
              </div>
              <span className="text-xs text-burgundy/70">{hint}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {notes[key].map((note) => (
                <Link
                  key={note}
                  href={`/products?q=${encodeURIComponent(note)}`}
                  title={`عرض العطور التي تحتوي على ${note}`}
                  className="rounded-full border border-chocolate/20 bg-beige px-3 py-1 text-xs font-medium text-burgundy transition hover:border-gold hover:bg-burgundy hover:text-cream"
                >
                  {note}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-burgundy/75">
        اضغط على أي نوتة لاستكشاف العطور الأخرى بنفس النوتة.
      </p>
    </section>
  );
}
