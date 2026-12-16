"use client";

import Image from "next/image";
import { useState } from "react";
import { BLUR_PLACEHOLDER } from "@/lib/images";
import NoImagePanel from "@/components/products/NoImagePanel";

export default function ProductGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const safeImages = images ?? [];

  if (safeImages.length === 0) {
    return (
      <div className="aspect-square overflow-hidden rounded-2xl">
        <NoImagePanel name={name} />
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setZoomed((value) => !value)}
        aria-label={zoomed ? "تصغير الصورة" : "تكبير الصورة"}
        aria-pressed={zoomed}
        className="block aspect-square w-full overflow-hidden rounded-2xl bg-white"
      >
        <Image
          src={safeImages[activeIndex].full}
          alt={name}
          loading="eager"
          width={1200}
          height={1200}
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
          className={`size-full object-cover transition duration-300 ${
            zoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
          }`}
        />
      </button>
      {safeImages.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {safeImages.map((image, index) => (
            <li key={image.thumb} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setZoomed(false);
                }}
                aria-label={`عرض الصورة ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`block size-20 overflow-hidden rounded-lg border-2 ${
                  index === activeIndex ? "border-burgundy" : "border-transparent"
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
