import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const SOCIAL_LINKS = [
  { href: buildWhatsAppUrl(), label: "واتساب", Icon: WhatsAppIcon },
  { href: INSTAGRAM_URL, label: "إنستجرام", Icon: InstagramIcon },
  { href: TIKTOK_URL, label: "تيك توك", Icon: TikTokIcon },
  { href: FACEBOOK_URL, label: "فيسبوك", Icon: FacebookIcon },
];
