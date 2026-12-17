import { SITE_NAME, SITE_URL, WHATSAPP_NUMBER, hasRealSiteUrl } from "@/lib/site";
import { formatPrice, getConcentrationLabel } from "@/lib/products";

export const GENERAL_MESSAGE = `مرحبًا ${SITE_NAME}، أريد الاستفسار عن العطور.`;

export function buildWhatsAppUrl(message = GENERAL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsAppDisplay() {
  if (!WHATSAPP_NUMBER) return "";
  // Format Egyptian numbers (20 + 10 digits) as "+20 10 3680 9474"
  const egMatch = WHATSAPP_NUMBER.match(/^(20)(\d{2})(\d{4})(\d{4})$/);
  if (egMatch) {
    return `+${egMatch[1]} ${egMatch[2]} ${egMatch[3]} ${egMatch[4]}`;
  }
  return `+${WHATSAPP_NUMBER}`;
}

function formatSafeSize(variant) {
  const sizeText = variant?.label ?? (Number.isFinite(variant?.ml) ? `${variant.ml} مل` : "");
  if (!sizeText) return "";
  // Isolate "9 × 10 مل" as one LTR block so its order survives inside Arabic text.
  return sizeText.includes("×") ? `\u2066${sizeText}\u2069` : sizeText;
}

export function buildProductMessage(product, variant, quantity = 1) {
  const safeSize = formatSafeSize(variant);
  const size = safeSize ? ` — ${safeSize}` : "";
  const concentration = product.concentration
    ? ` (${getConcentrationLabel(product.concentration)})`
    : "";
  const price = variant ? ` بسعر ${formatPrice(variant.price)}` : "";
  const total =
    variant && quantity > 1
      ? ` — الكمية: ${quantity} (الإجمالي: ${formatPrice(variant.price * quantity)})`
      : "";
  const urlLine = hasRealSiteUrl() ? `\n${SITE_URL}/products/${product.slug}` : "";

  return `مرحبًا، أريد طلب: ${product.name}${size}${concentration}${price}${total}${urlLine}`;
}

export function buildCartMessage(items, customer = {}) {
  if (!items?.length) return GENERAL_MESSAGE;

  const lines = items.map((item, index) => {
    const safeSize = formatSafeSize(item.variant);
    const sizePart = safeSize ? ` (${safeSize})` : "";
    const lineTotal = formatPrice(item.variant.price * item.quantity);
    return `${index + 1}. ${item.product.name}${sizePart} × ${item.quantity} — ${lineTotal}`;
  });

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const savings = items.reduce((sum, item) => {
    const diff =
      item.variant.oldPrice && item.variant.oldPrice > item.variant.price
        ? (item.variant.oldPrice - item.variant.price) * item.quantity
        : 0;
    return sum + diff;
  }, 0);

  const details = [];
  if (customer.name?.trim()) details.push(`الاسم: ${customer.name.trim()}`);
  if (customer.city?.trim()) details.push(`المحافظة: ${customer.city.trim()}`);
  if (customer.note?.trim()) details.push(`ملاحظات: ${customer.note.trim()}`);

  const parts = [
    `مرحبًا ${SITE_NAME}، أريد تأكيد هذا الطلب:`,
    "",
    ...lines,
    "",
    `الإجمالي: ${formatPrice(subtotal)}`,
  ];

  if (savings > 0) {
    parts.push(`إجمالي التوفير: ${formatPrice(savings)}`);
  }

  if (details.length > 0) {
    parts.push("", ...details);
  }

  return parts.join("\n");
}

export function buildQuizMessage({ scentLabel, occasionLabel, budgetLabel, picks = [] }) {
  const parts = [
    `مرحبًا ${SITE_NAME}، جرّبت مستشار العطور على الموقع وأحتاج ترشيحًا مناسبًا:`,
    scentLabel ? `• الطابع المفضل: ${scentLabel}` : null,
    occasionLabel ? `• الاستخدام: ${occasionLabel}` : null,
    budgetLabel ? `• الميزانية: ${budgetLabel}` : null,
    picks.length ? `• أقرب عطور أعجبتني: ${picks.map((p) => p.name).join("، ")}` : null,
  ].filter(Boolean);

  return parts.join("\n");
}
