"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CAMPAIGN_SLIDES } from "@/data/campaign";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE_TAGLINE } from "@/lib/site";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = CAMPAIGN_SLIDES[activeIndex];
  const title = slide?.title ?? SITE_TAGLINE;

  return (
    <section className="bg-burgundy text-cream">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[1440px] overflow-hidden md:aspect-[16/9]">
        {slide?.image ? (
          <>
            <Image
              src={slide.image}
              alt={slide.imageAlt ?? ""}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className={`object-cover ${slide.mobileImage ? "hidden md:block" : ""}`}
            />
            {slide.mobileImage && (
              <Image
                src={slide.mobileImage}
                alt={slide.imageAlt ?? ""}
                fill
                sizes="100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover md:hidden"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/35 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_0%,var(--color-chocolate)_0%,var(--color-burgundy)_65%)]" />
        )}

        <div className="relative z-10 flex h-full max-w-xl flex-col justify-end gap-4 p-6 md:p-12">
          <h1 className="text-3xl font-extrabold leading-tight md:text-5xl md:leading-tight">
            {title}
          </h1>
          {slide?.subtitle && <p className="text-lg opacity-90">{slide.subtitle}</p>}
          {slide?.href ? (
            <Link
              href={slide.href}
              className="inline-flex w-fit items-center justify-center rounded-full border border-gold bg-cream px-7 py-3 font-bold text-burgundy transition hover:bg-beige"
            >
              {slide.ctaLabel ?? "اكتشف المجموعة"}
            </Link>
          ) : (
            <WhatsAppButton source="hero" tone="light" className="w-fit">
              اطلب على واتساب
            </WhatsAppButton>
          )}
        </div>

        {CAMPAIGN_SLIDES.length > 1 && (
          <ul className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {CAMPAIGN_SLIDES.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`الشريحة ${index + 1}`}
                  aria-pressed={index === activeIndex}
                  className={`size-2.5 rounded-full transition ${
                    index === activeIndex ? "bg-gold" : "bg-cream/50 hover:bg-cream"
                  }`}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
