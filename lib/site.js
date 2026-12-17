const PLACEHOLDER_SITE_URL = "https://example.com";
const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_NAME = "أثر العود";
export const SITE_TAGLINE = "عطور تترك أثرًا يشبهك";
export const SITE_URL = envSiteUrl || PLACEHOLDER_SITE_URL;
export const WHATSAPP_NUMBER = "201036809474"; // digits only, country code first, no plus sign, no spaces
export const FACEBOOK_URL = "https://www.facebook.com/share/1RudVWyNmL/";
export const INSTAGRAM_URL = "https://www.instagram.com/athar_aloud.eg";
export const TIKTOK_URL = "https://tiktok.com/@athar_aloud.eg";
export const RESPONSE_HOURS = "الرد متاح 24 ساعة";
export const SHIPPING_NOTE = "شحن لكل محافظات مصر"; // confirmed text, use as written
export const PAYMENT_NOTE = "تدفع ديبوزت وقت الطلب، والباقي عند الاستلام"; // confirmed text, use as written
export const ORIGINAL_GUARANTEE = true; // confirmed by the owner
export const COMMERCIAL_REGISTRY = ""; // TODO(brand): commercial registry number, or leave empty
export const TAX_ID = ""; // TODO(brand): tax ID, or leave empty

// The bare facebook.com root is the placeholder, not the brand's page.
const FACEBOOK_PLACEHOLDER = "https://www.facebook.com/";

export function hasRealSiteUrl() {
  return Boolean(SITE_URL && SITE_URL !== PLACEHOLDER_SITE_URL);
}

export function getFacebookPageUrl() {
  if (!FACEBOOK_URL || FACEBOOK_URL === FACEBOOK_PLACEHOLDER) return null;
  return FACEBOOK_URL;
}
