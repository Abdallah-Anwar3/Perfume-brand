import Link from "next/link";
import { getCollections, getProductsByCollection } from "@/lib/collections";

export const metadata = {
  title: "الأقسام",
  description: "تصفّح عطور أثر العود حسب القسم.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm text-burgundy/85">
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        <span aria-hidden="true" className="px-2">
          /
        </span>
        <span className="text-burgundy">الأقسام</span>
      </nav>
      <h1 className="mb-8 text-center text-3xl font-bold">الأقسام</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {getCollections().map(({ slug, nameAr, nameEn, blurb }) => (
          <li key={slug} data-reveal>
            <Link
              href={`/collections/${slug}`}
              className="group flex h-full flex-col rounded-2xl border border-gold bg-beige p-6 transition hover:bg-burgundy hover:text-cream"
            >
              <h2 className="text-2xl font-bold">{nameAr}</h2>
              <p dir="ltr" className="mt-1 text-start text-sm opacity-85">
                {nameEn}
              </p>
              <p className="mt-4 flex-1 leading-relaxed">{blurb}</p>
              <p className="mt-4 text-sm font-bold">
                {getProductsByCollection(slug).length} منتج ←
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
