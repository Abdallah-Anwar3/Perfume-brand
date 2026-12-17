"use client";

import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SIZE_CLASSES = {
  md: "px-7 py-3 text-base",
  sm: "px-3 py-2.5 text-xs sm:text-sm",
};

const TONE_CLASSES = {
  // Default: burgundy button with a thin gold border, for cream and beige surfaces.
  default: "border border-gold bg-burgundy text-cream hover:bg-chocolate",
  // For burgundy or photo surfaces, where a burgundy button would disappear.
  light: "border border-gold bg-cream text-burgundy hover:bg-beige",
};

const ICON_CLASSES = {
  md: "size-5",
  sm: "size-4",
};

export default function WhatsAppButton({
  message,
  source = "unknown",
  size = "md",
  tone = "default",
  children,
  className = "",
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source)}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition ${TONE_CLASSES[tone]} ${SIZE_CLASSES[size]} ${className}`}
    >
      <MessageCircle
        className={`shrink-0 ${ICON_CLASSES[size]}`}
        aria-hidden="true"
      />
      {children}
    </a>
  );
}
