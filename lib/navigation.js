import { Briefcase, MessageCircle, ThumbsUp } from "lucide-react";
import { FACEBOOK_URL, LINKEDIN_URL } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const NAV_LINKS = [
  { href: "/products", label: "المنتجات" },
  { href: "/about", label: "عننا" },
  { href: "/contact", label: "تواصل" },
];

export const SOCIAL_LINKS = [
  { href: buildWhatsAppUrl(), label: "واتساب", Icon: MessageCircle },
  { href: FACEBOOK_URL, label: "فيسبوك", Icon: ThumbsUp },
  { href: LINKEDIN_URL, label: "لينكدإن", Icon: Briefcase },
];
