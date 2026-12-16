export const SITE_NAME = "أثر العود";
export const SITE_TAGLINE = "عطور تترك أثرًا يشبهك";
export const SITE_URL = "https://example.com"; // TODO(brand): production domain, no trailing slash
export const WHATSAPP_NUMBER = "201036809474"; // digits only, country code first, no plus sign, no spaces
export const FACEBOOK_URL = "https://www.facebook.com/share/1RudVWyNmL/";
export const INSTAGRAM_URL = "https://www.instagram.com/athar_aloud.eg";
export const TIKTOK_URL = "https://tiktok.com/@athar_aloud.eg";
export const RESPONSE_HOURS = ""; // TODO(brand): e.g. "من 10 صباحًا إلى 10 مساءً، الجمعة إجازة"
export const SHIPPING_NOTE = "شحن لكل محافظات مصر"; // confirmed text, use as written
export const PAYMENT_NOTE = "تدفع ديبوزت وقت الطلب، والباقي عند الاستلام"; // confirmed text, use as written
export const ORIGINAL_GUARANTEE = false; // TODO(brand): true only when every product is 100% original
export const COMMERCIAL_REGISTRY = ""; // TODO(brand): commercial registry number, or leave empty
export const TAX_ID = ""; // TODO(brand): tax ID, or leave empty

// The bare facebook.com root is the placeholder, not the brand's page.
const FACEBOOK_PLACEHOLDER = "https://www.facebook.com/";

export function getFacebookPageUrl() {
  if (!FACEBOOK_URL || FACEBOOK_URL === FACEBOOK_PLACEHOLDER) return null;
  return FACEBOOK_URL;
}
