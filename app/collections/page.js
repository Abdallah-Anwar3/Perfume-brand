import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCollections, getProductsByCollection } from "@/lib/collections";
import { BLUR_PLACEHOLDER } from "@/lib/images";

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
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {getCollections().map(({ slug, nameAr, nameEn, blurb }) => {
          const items = getProductsByCollection(slug);
          const cover =
            items.find((item) => item.featured && item.images?.[0])?.images?.[0] ??
            items.find((item) => item.images?.[0])?.images?.[0] ??
            null;

          return (
            <li key={slug} data-reveal>
              <Link
                href={`/collections/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold bg-beige p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-burgundy hover:text-cream hover:shadow-md"
              >
                {cover && (
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-white">
                    <Image
                      src={cover.thumb}
                      alt={nameAr}
                      fill
                      placeholder="blur"
                      blurDataURL={BLUR_PLACEHOLDER}
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 48vw, 95vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <h2 className="text-2xl font-bold">{nameAr}</h2>
                <p dir="ltr" className="mt-1 text-right text-sm opacity-85">
                  {nameEn}
                </p>
                <p className="mt-3 flex-1 leading-relaxed">{blurb}</p>
                <p className="mt-4 flex items-center justify-between text-sm font-bold">
                  <span>{items.length} منتج</span>
                  <ArrowLeft
                    className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
