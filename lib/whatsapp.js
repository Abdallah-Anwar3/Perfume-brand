import { WHATSAPP_NUMBER } from "@/lib/site";
import { formatPrice } from "@/lib/products";

export const GENERAL_MESSAGE = "مرحبًا، أريد الاستفسار عن العطور.";

export function buildWhatsAppUrl(message = GENERAL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductMessage(product) {
  return `مرحبًا، أريد طلب: ${product.name} بسعر ${formatPrice(product.price)}`;
}
