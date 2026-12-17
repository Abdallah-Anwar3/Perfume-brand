"use client";

import { Check, Heart, Minus, Plus, Share2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import DiscountBadge from "@/components/ui/DiscountBadge";
import PriceTag from "@/components/ui/PriceTag";
import SizeLabel from "@/components/ui/SizeLabel";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import {
  formatPrice,
  getDefaultVariant,
  getVariantByKey,
  getVariantKey,
  getVariants,
} from "@/lib/products";
import { getFacebookPageUrl } from "@/lib/site";
import { getTrustPoints } from "@/lib/trust";
import { buildProductMessage } from "@/lib/whatsapp";

export default function ProductPurchase({ product }) {
  const { addToCart, isFavorite, toggleFavorite } = useStore();
  const variants = getVariants(product);
  const [selectedKey, setSelectedKey] = useState(() =>
    getVariantKey(getDefaultVariant(product)),
  );
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  const variant = getVariantByKey(product, selectedKey);
  const trustPoints = getTrustPoints();
  const facebookUrl = getFacebookPageUrl();
  const saved = isFavorite(product.slug);

  if (!variant) {
    return (
      <p className="font-bold text-burgundy">السعر عند الطلب — راسلنا على واتساب.</p>
    );
  }

  const totalPrice = variant.price * quantity;
  const totalOldPrice = variant.oldPrice ? variant.oldPrice * quantity : null;
  const message = buildProductMessage(product, variant, quantity);

  async function handleShare() {
    const url = window.location.href;
    const shareData = {
      title: product.name,
      text: `${product.name} — ${formatPrice(variant.price)}`,
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore user-cancelled share dialogs.
    }
  }

  return (
    <div>
      <PriceTag price={totalPrice} oldPrice={totalOldPrice} size="lg" />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <DiscountBadge price={variant.price} oldPrice={variant.oldPrice} />
        {quantity > 1 && (
          <span className="text-xs font-medium text-burgundy/80">
            ({formatPrice(variant.price)} للعبوة × {quantity})
          </span>
        )}
      </div>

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
              const key = getVariantKey(item);
              const isSelected = key === getVariantKey(variant);

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedKey(key)}
                  aria-pressed={isSelected}
                  disabled={!item.inStock}
                  className={`rounded-full border px-5 py-2.5 transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSelected
                      ? "border-gold bg-burgundy font-bold text-cream"
                      : "border-chocolate hover:bg-chocolate hover:text-cream"
                  }`}
                >
                  <SizeLabel label={item.label ?? `${item.ml} مل`} />
                  {!item.inStock && " — غير متوفر"}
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
          <span aria-live="polite" className="w-8 text-center font-bold tabular-nums">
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

      <div className="mt-6 flex flex-wrap gap-2.5">
        <WhatsAppButton
          message={message}
          source={`product:${product.slug}`}
          className="flex-1 sm:flex-initial"
        >
          {variant.inStock ? "اطلب على واتساب" : "اسأل عن التوفر"}
        </WhatsAppButton>

        {variant.inStock && (
          <button
            type="button"
            onClick={() => addToCart(product, variant, quantity)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-burgundy bg-beige px-6 py-3 text-base font-bold text-burgundy transition hover:bg-burgundy hover:text-cream sm:flex-initial"
          >
            <ShoppingBag className="size-5 shrink-0" aria-hidden="true" />
            أضف للسلة
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => toggleFavorite(product.slug)}
          aria-pressed={saved}
          className="inline-flex items-center gap-1.5 font-bold text-burgundy transition hover:text-chocolate"
        >
          <Heart className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
          <span>{saved ? "في المفضلة" : "حفظ في المفضلة"}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 font-bold text-burgundy transition hover:text-chocolate"
        >
          {copied ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              <span>تم نسخ الرابط</span>
            </>
          ) : (
            <>
              <Share2 className="size-4" aria-hidden="true" />
              <span>مشاركة العطر</span>
            </>
          )}
        </button>

        {facebookUrl && (
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-gold underline-offset-4"
          >
            أو اطلب من فيسبوك
          </a>
        )}
      </div>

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
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold tabular-nums text-burgundy [unicode-bidi:isolate]">
            {formatPrice(totalPrice)}
          </span>
          <div className="flex items-center gap-2">
            {variant.inStock && (
              <button
                type="button"
                onClick={() => addToCart(product, variant, quantity)}
                aria-label="أضف إلى السلة"
                className="flex size-10 items-center justify-center rounded-full border border-burgundy bg-beige text-burgundy"
              >
                <ShoppingBag className="size-4" aria-hidden="true" />
              </button>
            )}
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
    </div>
  );
}
