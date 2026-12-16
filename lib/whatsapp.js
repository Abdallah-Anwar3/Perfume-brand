import { SITE_URL, WHATSAPP_NUMBER, getFacebookPageUrl } from "@/lib/site";
import { formatPrice, getConcentrationLabel } from "@/lib/products";

export const GENERAL_MESSAGE = "مرحبًا، أريد الاستفسار عن العطور.";

export function buildWhatsAppUrl(message = GENERAL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsAppDisplay() {
  // TODO(brand): format the number for reading, e.g. "+20 10 0000 0000"
  return WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : "";
}

export function buildProductMessage(product, variant, quantity = 1) {
  const sizeText = variant?.label ?? (Number.isFinite(variant?.ml) ? `${variant.ml} مل` : "");
  // Isolate "9 × 10 مل" as one LTR block so its order survives inside Arabic text.
  const safeSize = sizeText.includes("×") ? `\u2066${sizeText}\u2069` : sizeText;
  const size = safeSize ? ` — ${safeSize}` : "";
  const concentration = product.concentration
    ? ` (${getConcentrationLabel(product.concentration)})`
    : "";
  const price = variant ? ` بسعر ${formatPrice(variant.price)}` : "";
  const qty = quantity > 1 ? ` — الكمية: ${quantity}` : "";
  const url = `${SITE_URL}/products/${product.slug}`;
  const facebook = getFacebookPageUrl();
  const facebookLine = facebook ? `\nصفحتنا على فيسبوك: ${facebook}` : "";

  return `مرحبًا، أريد طلب: ${product.name}${size}${concentration}${price}${qty}\n${url}${facebookLine}`;
}
