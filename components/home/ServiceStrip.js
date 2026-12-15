import TodoNote from "@/components/ui/TodoNote";
import { getTrustPoints } from "@/lib/trust";

export default function ServiceStrip() {
  const points = getTrustPoints();

  if (!points.length) {
    if (process.env.NODE_ENV === "production") return null;

    return (
      <div className="mx-auto max-w-6xl px-4 py-4">
        <TodoNote>
          سطر الثقة (الشحن، الاستبدال، أصلي 100%) بيظهر لما تتحط قيمه في lib/site.js.
        </TodoNote>
      </div>
    );
  }

  return (
    <section className="border-y border-forest/15 bg-white/60">
      <ul className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm sm:flex-row sm:justify-center sm:gap-10">
        {points.map(({ key, Icon, label }) => (
          <li key={key} className="flex items-center justify-center gap-2">
            <Icon className="size-5 shrink-0 text-brass-ink" aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
