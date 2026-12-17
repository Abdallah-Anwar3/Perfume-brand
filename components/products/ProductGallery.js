"use client";

import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import NoImagePanel from "@/components/products/NoImagePanel";
import { BLUR_PLACEHOLDER } from "@/lib/images";

export default function ProductGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const safeImages = images ?? [];
  const total = safeImages.length;

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  if (total === 0) {
    return (
      <div className="aspect-square overflow-hidden rounded-2xl">
        <NoImagePanel name={name} />
      </div>
    );
  }

  const goPrev = () => {
    setActiveIndex((idx) => (idx - 1 + total) % total);
    setZoomed(false);
  };

  const goNext = () => {
    setActiveIndex((idx) => (idx + 1) % total);
    setZoomed(false);
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl bg-white">
        <button
          type="button"
          onClick={() => setZoomed((value) => !value)}
          aria-label={zoomed ? "تصغير الصورة" : "تكبير الصورة"}
          aria-pressed={zoomed}
          className="block aspect-square w-full overflow-hidden"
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

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 flex size-8 items-center justify-center rounded-full bg-cream/90 text-burgundy shadow-xs"
        >
          {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
        </span>

        {total > 1 && (
          <>
            <span
              dir="ltr"
              className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-burgundy/90 px-2.5 py-0.5 text-xs font-bold tabular-nums text-cream"
            >
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="الصورة السابقة"
              className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-chocolate/15 bg-cream/90 text-burgundy shadow-sm transition hover:bg-burgundy hover:text-cream"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="الصورة التالية"
              className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-chocolate/15 bg-cream/90 text-burgundy shadow-sm transition hover:bg-burgundy hover:text-cream"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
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
                className={`block size-20 overflow-hidden rounded-lg border-2 transition ${
                  index === activeIndex ? "border-burgundy" : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.thumb}
                  alt={`${name} — صورة ${index + 1}`}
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
