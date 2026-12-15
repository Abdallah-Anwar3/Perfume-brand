"use client";

import { useState } from "react";
import DiscountBadge from "@/components/ui/DiscountBadge";
import PriceTag from "@/components/ui/PriceTag";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { getDefaultVariant, getVariants } from "@/lib/products";
import { buildProductMessage } from "@/lib/whatsapp";

export default function ProductPurchase({ product }) {
  const variants = getVariants(product);
  const [selectedMl, setSelectedMl] = useState(getDefaultVariant(product)?.ml ?? null);
  const variant = variants.find((item) => item.ml === selectedMl) ?? variants[0];

  if (!variant) {
    return (
      <p className="font-bold text-brass-ink">
        السعر عند الطلب — راسلنا على واتساب.
      </p>
    );
  }

  return (
    <div>
      <PriceTag price={variant.price} oldPrice={variant.oldPrice} size="lg" />
      <DiscountBadge
        price={variant.price}
        oldPrice={variant.oldPrice}
        className="mt-3"
      />

      {variants.length > 1 && (
        <div role="group" aria-label="اختر الحجم" className="mt-6">
          <p className="mb-2 font-bold">الحجم</p>
          <div className="flex flex-wrap gap-2">
            {variants.map((item) => {
              const isSelected = item.ml === variant.ml;

              return (
                <button
                  key={item.ml}
                  type="button"
                  onClick={() => setSelectedMl(item.ml)}
                  aria-pressed={isSelected}
                  disabled={!item.inStock}
                  className={`rounded-full border px-5 py-2.5 transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSelected
                      ? "border-brass bg-brass font-bold text-deep"
                      : "border-forest hover:bg-forest hover:text-cream"
                  }`}
                >
                  {item.ml} مل{!item.inStock && " — غير متوفر"}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <WhatsAppButton
        message={buildProductMessage(product, variant)}
        source={`product:${product.slug}`}
        className="mt-6 w-full sm:w-auto"
      >
        {variant.inStock ? "اطلب على واتساب" : "اسأل عن التوفر"}
      </WhatsAppButton>
    </div>
  );
}
