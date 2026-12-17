"use client";

import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import NoImagePanel from "@/components/products/NoImagePanel";
import { useStore } from "@/components/store/StoreProvider";
import SizeLabel from "@/components/ui/SizeLabel";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { BLUR_PLACEHOLDER } from "@/lib/images";
import { formatPrice } from "@/lib/products";
import { PAYMENT_NOTE, SHIPPING_NOTE } from "@/lib/site";
import { buildCartMessage } from "@/lib/whatsapp";

export default function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartSavings,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const whatsappMessage = buildCartMessage(cartItems, {
    name: customerName,
    city: customerCity,
    note: customerNote,
  });

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="سلة الطلب">
      <button
        type="button"
        aria-label="إغلاق السلة"
        tabIndex={-1}
        onClick={closeCart}
        className="drawer-backdrop absolute inset-0 bg-chocolate/60"
      />
      <aside className="drawer-panel-left absolute inset-y-0 left-0 flex w-[92%] max-w-md flex-col bg-cream text-burgundy shadow-2xl">
        <div className="flex items-center justify-between border-b border-chocolate/15 bg-burgundy px-5 py-4 text-cream">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-gold" aria-hidden="true" />
            <h2 className="text-lg font-bold">
              سلة الطلب {cartCount > 0 ? `(${cartCount})` : ""}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="إغلاق السلة"
            className="flex size-10 items-center justify-center rounded-full text-gold transition hover:bg-chocolate/50"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-gold/60 bg-beige">
              <ShoppingBag className="size-7 text-burgundy" aria-hidden="true" />
            </div>
            <p className="font-heading text-lg font-bold">سلة الطلب فارغة حاليًا</p>
            <p className="mt-2 max-w-xs text-sm text-burgundy/80">
              أضف العطور التي تعجبك هنا، وأرسل طلبك بالكامل في رسالة واتساب واحدة.
            </p>
            <Link
              href="/products"
              onClick={closeCart}
              className="mt-6 rounded-full border border-gold bg-burgundy px-6 py-2.5 text-sm font-bold text-cream transition hover:bg-chocolate"
            >
              تصفّح العطور
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {cartItems.map(({ product, variant, variantKey, quantity }) => {
                  const image = product.images?.[0];
                  const sizeLabel =
                    variant.label ?? (Number.isFinite(variant.ml) ? `${variant.ml} مل` : "");

                  return (
                    <li
                      key={`${product.slug}:${variantKey}`}
                      className="flex gap-3 rounded-2xl border border-chocolate/15 bg-beige p-3"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeCart}
                        className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white"
                      >
                        {image ? (
                          <Image
                            src={image.thumb}
                            alt={product.name}
                            fill
                            placeholder="blur"
                            blurDataURL={BLUR_PLACEHOLDER}
                            sizes="80px"
                            className="object-cover"
                          />
                        ) : (
                          <NoImagePanel name={product.name} className="text-xs" />
                        )}
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={closeCart}
                              className="line-clamp-1 font-heading text-sm font-bold hover:underline"
                            >
                              {product.name}
                            </Link>
                            {sizeLabel && (
                              <p className="text-xs text-burgundy/75">
                                <SizeLabel label={sizeLabel} />
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.slug, variantKey)}
                            aria-label={`حذف ${product.name}`}
                            className="flex size-7 shrink-0 items-center justify-center rounded-full text-chocolate/70 transition hover:bg-burgundy/10 hover:text-burgundy"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-full border border-chocolate/25 bg-cream">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.slug, variantKey, quantity - 1)}
                              aria-label="تقليل الكمية"
                              className="flex size-7 items-center justify-center"
                            >
                              <Minus className="size-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.slug, variantKey, quantity + 1)}
                              aria-label="زيادة الكمية"
                              className="flex size-7 items-center justify-center"
                            >
                              <Plus className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-bold tabular-nums text-burgundy [unicode-bidi:isolate]">
                            {formatPrice(variant.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 rounded-2xl border border-chocolate/15 bg-beige/70 p-3">
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  aria-expanded={showDetails}
                  className="flex w-full items-center justify-between text-sm font-bold text-burgundy"
                >
                  <span>إضافة بيانات التوصيل (اختياري)</span>
                  <span className="text-xs text-burgundy/75">{showDetails ? "إخفاء" : "إضافة"}</span>
                </button>
                {showDetails && (
                  <div className="mt-3 grid gap-2.5">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(event) => setCustomerName(event.target.value)}
                      placeholder="الاسم"
                      className="w-full rounded-xl border border-chocolate/25 bg-white px-3.5 py-2 text-sm text-burgundy placeholder:text-chocolate/50"
                    />
                    <input
                      type="text"
                      value={customerCity}
                      onChange={(event) => setCustomerCity(event.target.value)}
                      placeholder="المحافظة / المنطقة"
                      className="w-full rounded-xl border border-chocolate/25 bg-white px-3.5 py-2 text-sm text-burgundy placeholder:text-chocolate/50"
                    />
                    <input
                      type="text"
                      value={customerNote}
                      onChange={(event) => setCustomerNote(event.target.value)}
                      placeholder="ملاحظة (مثلاً: تغليف هدية)"
                      className="w-full rounded-xl border border-chocolate/25 bg-white px-3.5 py-2 text-sm text-burgundy placeholder:text-chocolate/50"
                    />
                  </div>
                )}
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-chocolate/75 underline underline-offset-4 transition hover:text-burgundy"
                >
                  إفراغ السلة
                </button>
              </div>
            </div>

            <div className="border-t border-chocolate/15 bg-beige px-5 py-4">
              {cartSavings > 0 && (
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-chocolate">
                  <span>إجمالي التوفير</span>
                  <span className="tabular-nums [unicode-bidi:isolate]">
                    {formatPrice(cartSavings)}
                  </span>
                </div>
              )}
              <div className="mb-3 flex items-baseline justify-between">
                <span className="font-heading text-base font-bold">الإجمالي</span>
                <span className="font-heading text-2xl font-extrabold tabular-nums text-burgundy [unicode-bidi:isolate]">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
              <WhatsAppButton
                message={whatsappMessage}
                source="cart-drawer"
                className="w-full"
              >
                إرسال الطلب على واتساب
              </WhatsAppButton>
              <p className="mt-2.5 text-center text-xs text-burgundy/80">
                {SHIPPING_NOTE} · {PAYMENT_NOTE}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>,
    document.body,
  );
}
