"use client";

import { Minus, Plus } from "lucide-react";
import SizeLabel from "@/components/ui/SizeLabel";
import { useState } from "react";
import DiscountBadge from "@/components/ui/DiscountBadge";
import PriceTag from "@/components/ui/PriceTag";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { formatPrice, getDefaultVariant, getVariants } from "@/lib/products";
import { getFacebookPageUrl } from "@/lib/site";
import { getTrustPoints } from "@/lib/trust";
import { buildProductMessage } from "@/lib/whatsapp";

export default function ProductPurchase({ product }) {
  const variants = getVariants(product);
  const [selectedMl, setSelectedMl] = useState(getDefaultVariant(product)?.ml ?? null);
  const [quantity, setQuantity] = useState(1);
  const variant = variants.find((item) => item.ml === selectedMl) ?? variants[0];
  const trustPoints = getTrustPoints();
  const facebookUrl = getFacebookPageUrl();

  if (!variant) {
    return (
      <p className="font-bold text-burgundy">السعر عند الطلب — راسلنا على واتساب.</p>
    );
  }

  const message = buildProductMessage(product, variant, quantity);

  return (
    <div>
      <PriceTag price={variant.price} oldPrice={variant.oldPrice} size="lg" />
      <DiscountBadge
        price={variant.price}
        oldPrice={variant.oldPrice}
        className="mt-3"
      />

      {variants.length === 1 && variant.label && (
        <p className="mt-4">
          <span className="font-bold">الحجم: </span>
          <SizeLabel label={variant.label} />
        </p>
      )}

      {variants.length > 1 && (
        <div role="group" aria-label="اختر الحجم" className="mt-6">
          <p className="mb-2 font-bold">الحجم</p>
          <div className="flex flex-wrap gap-2">
            {variants.map((item) => {
              const isSelected = item.ml === variant.ml;

              return (
                <button
                  key={item.label ?? item.ml}
                  type="button"
                  onClick={() => setSelectedMl(item.ml)}
                  aria-pressed={isSelected}
                  disabled={!item.inStock}
                  className={`rounded-full border px-5 py-2.5 transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSelected
                      ? "border-gold bg-burgundy font-bold text-cream"
                      : "border-chocolate hover:bg-chocolate hover:text-cream"
                  }`}
                >
                  <SizeLabel label={item.label ?? `${item.ml} مل`} />{!item.inStock && " — غير متوفر"}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-3">
        <p className="font-bold">الكمية</p>
        <div className="flex items-center rounded-full border border-chocolate/30 bg-white">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="تقليل الكمية"
            className="flex size-10 items-center justify-center"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span aria-live="polite" className="w-8 text-center font-bold">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            aria-label="زيادة الكمية"
            className="flex size-10 items-center justify-center"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <WhatsAppButton
        message={message}
        source={`product:${product.slug}`}
        className="mt-6 w-full sm:w-auto"
      >
        {variant.inStock ? "اطلب على واتساب" : "اسأل عن التوفر"}
      </WhatsAppButton>

      {facebookUrl && (
        <p className="mt-3 text-sm">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-gold underline-offset-4"
          >
            أو اطلب من صفحتنا على فيسبوك
          </a>
        </p>
      )}

      {trustPoints.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-chocolate/20 pt-5 text-sm text-burgundy/85">
          {trustPoints.map(({ key, Icon, label }) => (
            <li key={key} className="flex items-start gap-2">
              <Icon className="mt-0.5 size-4 shrink-0 text-burgundy" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-chocolate/20 bg-cream/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3">
          <span className="font-bold text-burgundy">{formatPrice(variant.price)}</span>
          <WhatsAppButton
            message={message}
            source={`product-sticky:${product.slug}`}
            size="sm"
          >
            {variant.inStock ? "اطلب على واتساب" : "اسأل عن التوفر"}
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
