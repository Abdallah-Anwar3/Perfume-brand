import { Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORY_IMAGES } from "@/data/categories";

export default function CategoryCircles({ categories }) {
  if (!categories.length) return null;

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-10">
      <ul className="flex gap-5 overflow-x-auto pb-2 sm:justify-center">
        {categories.map((category) => {
          const image = CATEGORY_IMAGES[category];

          return (
            <li key={category} className="shrink-0">
              <Link
                href={`/products?category=${encodeURIComponent(category)}`}
                className="group flex w-24 flex-col items-center gap-2 sm:w-28"
              >
                <span className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-beige ring-1 ring-gold">
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <Sparkles className="size-6 text-burgundy" aria-hidden="true" />
                  )}
                </span>
                <span className="text-center text-sm font-bold transition group-hover:text-burgundy">
                  {category}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
