"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { CAMPAIGN_SLIDES } from "@/data/campaign";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Desktop and mobile art are separate files, so a <picture> lets the browser download only one.
function SlideImage({ slide }) {
  const common = { alt: slide.imageAlt ?? "", fill: true, sizes: "100vw", quality: 80 };
  const desktop = getImageProps({ ...common, src: slide.image });
  const mobile = getImageProps({ ...common, src: slide.mobileImage ?? slide.image });
  const { srcSet: mobileSrcSet, ...imgProps } = mobile.props;

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.props.srcSet} />
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      <img
        {...imgProps}
        alt={slide.imageAlt ?? ""}
        loading="eager"
        fetchPriority="high"
        className="object-cover"
      />
    </picture>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = CAMPAIGN_SLIDES[activeIndex];

  // The campaign art carries its own text and button, so nothing is drawn over it.
  if (slide?.image) {
    return (
      <section data-reveal className="bg-cream">
        <h1 className="sr-only">
          {SITE_NAME} — {SITE_TAGLINE}
        </h1>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[1440px] overflow-hidden md:aspect-[16/9]">
          <Link
            href={slide.href ?? "/products"}
            aria-label={`${SITE_NAME} — ${slide.ctaLabel ?? "اتفرج على العطور"}`}
            className="absolute inset-0 block"
          >
            <SlideImage slide={slide} />
          </Link>
          {CAMPAIGN_SLIDES.length > 1 && (
            <ul className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {CAMPAIGN_SLIDES.map((item, index) => (
                <li key={item.image}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`الشريحة ${index + 1}`}
                    aria-pressed={index === activeIndex}
                    className={`size-2.5 rounded-full border border-burgundy transition ${
                      index === activeIndex ? "bg-burgundy" : "bg-cream"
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

  // No campaign art yet: branded panel with the tagline and the WhatsApp button.
  return (
    <section className="bg-burgundy text-cream">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[1440px] overflow-hidden md:aspect-[16/9]">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_0%,var(--color-chocolate)_0%,var(--color-burgundy)_65%)]" />
        <div className="relative z-10 flex h-full max-w-xl flex-col justify-end gap-4 p-6 md:p-12">
          <h1>{SITE_TAGLINE}</h1>
          <WhatsAppButton source="hero" tone="light" className="w-fit">
            اطلب على واتساب
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
