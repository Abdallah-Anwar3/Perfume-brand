import { SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";
import { formatPrice, getConcentrationLabel } from "@/lib/products";

export const GENERAL_MESSAGE = "مرحبًا، أريد الاستفسار عن العطور.";

export function buildWhatsAppUrl(message = GENERAL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsAppDisplay() {
  // TODO(brand): format the number for reading, e.g. "+20 10 0000 0000"
  return WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : "";
}

export function buildProductMessage(product, variant) {
  const size = variant ? ` — ${variant.ml} مل` : "";
  const concentration = product.concentration
    ? ` (${getConcentrationLabel(product.concentration)})`
    : "";
  const price = variant ? ` بسعر ${formatPrice(variant.price)}` : "";
  const url = `${SITE_URL}/products/${product.slug}`;
  return `مرحبًا، أريد طلب: ${product.name}${size}${concentration}${price}\n${url}`;
}
