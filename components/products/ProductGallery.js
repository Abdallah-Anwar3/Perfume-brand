"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images?.length ? images : [{ full: "/hero.webp", thumb: "/hero.webp" }];

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl bg-forest/10">
        <Image
          src={safeImages[activeIndex].full}
          alt={name}
          width={1200}
          height={1200}
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
          className="size-full object-cover"
        />
      </div>
      {safeImages.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {safeImages.map((image, index) => (
            <li key={image.thumb} className="shrink-0">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`عرض الصورة ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`block size-20 overflow-hidden rounded-lg border-2 ${
                  index === activeIndex ? "border-brass" : "border-transparent"
                }`}
              >
                <Image
                  src={image.thumb}
                  alt={name}
                  width={400}
                  height={400}
                  sizes="80px"
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
