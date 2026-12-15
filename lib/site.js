export const SITE_NAME = "اسم العلامة"; // TODO(brand): the real brand name, in Arabic
export const SITE_TAGLINE = "عطور تترك أثرًا يشبهك"; // TODO(brand)
export const SITE_URL = "https://example.com"; // TODO(brand): production domain, no trailing slash
export const WHATSAPP_NUMBER = "201000000000"; // TODO(brand): digits only, country code first, no plus sign, no spaces
export const FACEBOOK_URL = "https://www.facebook.com/"; // TODO(brand): full page URL, not the site root
export const INSTAGRAM_URL = "https://www.instagram.com/"; // TODO(brand): full profile URL
export const TIKTOK_URL = "https://www.tiktok.com/@"; // TODO(brand): full profile URL
export const RESPONSE_HOURS = ""; // TODO(brand): e.g. "من 10 صباحًا إلى 10 مساءً، الجمعة إجازة"
export const SHIPPING_NOTE = ""; // TODO(brand): which governorates you ship to and in how many days
export const RETURN_WINDOW_DAYS = null; // TODO(brand): number of days, or null until the policy is decided
export const ORIGINAL_GUARANTEE = false; // TODO(brand): true only when every product is 100% original
export const COMMERCIAL_REGISTRY = ""; // TODO(brand): commercial registry number, or leave empty
export const TAX_ID = ""; // TODO(brand): tax ID, or leave empty
export const PORTFOLIO_URL = "https://portfolio-abdallah-anwar.vercel.app/";
export const DEVELOPER_NAME = "عبدالله أنور";

// The bare facebook.com root is the placeholder, not the brand's page.
const FACEBOOK_PLACEHOLDER = "https://www.facebook.com/";

export function getFacebookPageUrl() {
  if (!FACEBOOK_URL || FACEBOOK_URL === FACEBOOK_PLACEHOLDER) return null;
  return FACEBOOK_URL;
}
