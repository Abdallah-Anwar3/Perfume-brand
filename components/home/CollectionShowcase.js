import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { getCollections, getProductsByCollection } from "@/lib/collections";
import { BLUR_PLACEHOLDER } from "@/lib/images";

export default function CollectionShowcase() {
  const collections = getCollections()
    .map((collection) => {
      const items = getProductsByCollection(collection.slug);
      const cover =
        items.find((item) => item.featured && item.images?.[0])?.images?.[0] ??
        items.find((item) => item.images?.[0])?.images?.[0] ??
        null;
      return { ...collection, count: items.length, cover };
    })
    .filter((collection) => collection.count > 0);

  if (!collections.length) return null;

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading>تصفّح حسب القسم</SectionHeading>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <Link
              href={`/collections/${collection.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/50 bg-beige p-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-burgundy hover:text-cream hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                {collection.cover && (
                  <Image
                    src={collection.cover.thumb}
                    alt={collection.nameAr}
                    fill
                    placeholder="blur"
                    blurDataURL={BLUR_PLACEHOLDER}
                    sizes="(min-width: 1024px) 210px, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="mt-3 flex flex-1 flex-col">
                <h3 className="font-heading text-base font-bold">{collection.nameAr}</h3>
                <p
                  dir="ltr"
                  className="text-right text-xs opacity-75 transition group-hover:opacity-90"
                >
                  {collection.nameEn}
                </p>
                <p className="mt-auto flex items-center justify-between pt-3 text-xs font-bold">
                  <span>{collection.count} منتج</span>
                  <ArrowLeft
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
