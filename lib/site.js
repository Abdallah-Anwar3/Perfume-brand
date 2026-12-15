export const SITE_NAME = "أثر العود";
export const SITE_TAGLINE = "عطور تترك أثرًا يشبهك";
export const SITE_URL = "https://example.com"; // TODO(brand): production domain, no trailing slash
export const WHATSAPP_NUMBER = "201111261218"; // digits only, country code first, no plus sign, no spaces
export const FACEBOOK_URL = "https://www.facebook.com/abdallah.anwar.790454";
export const INSTAGRAM_URL = ""; // TODO(brand): full profile URL; the icon stays hidden while this is empty
export const TIKTOK_URL = ""; // TODO(brand): full profile URL; the icon stays hidden while this is empty
export const RESPONSE_HOURS = ""; // TODO(brand): e.g. "من 10 صباحًا إلى 10 مساءً، الجمعة إجازة"
export const SHIPPING_NOTE = ""; // TODO(brand): which governorates you ship to and in how many days
export const RETURN_WINDOW_DAYS = null; // TODO(brand): number of days, or null until the policy is decided
export const ORIGINAL_GUARANTEE = false; // TODO(brand): true only when every product is 100% original
export const COMMERCIAL_REGISTRY = ""; // TODO(brand): commercial registry number, or leave empty
export const TAX_ID = ""; // TODO(brand): tax ID, or leave empty
export const PORTFOLIO_URL = "https://portfolio-abdallah-anwar.vercel.app/";
export const DEVELOPER_NAME = "عبدالله أنور";
export const DEVELOPER_LINKEDIN_URL = "https://www.linkedin.com/in/abdallah-anwar0/";

// The bare facebook.com root is the placeholder, not the brand's page.
const FACEBOOK_PLACEHOLDER = "https://www.facebook.com/";

export function getFacebookPageUrl() {
  if (!FACEBOOK_URL || FACEBOOK_URL === FACEBOOK_PLACEHOLDER) return null;
  return FACEBOOK_URL;
}
