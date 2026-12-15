"use client";

import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SIZE_CLASSES = {
  md: "px-7 py-3 text-base",
  sm: "px-3 py-2.5 text-xs sm:text-sm",
};

const ICON_CLASSES = {
  md: "size-5",
  sm: "size-4",
};

export default function WhatsAppButton({
  message,
  source = "unknown",
  size = "md",
  children,
  className = "",
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source)}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brass font-bold text-deep transition hover:brightness-110 ${SIZE_CLASSES[size]} ${className}`}
    >
      <MessageCircle
        className={`shrink-0 ${ICON_CLASSES[size]}`}
        aria-hidden="true"
      />
      {children}
    </a>
  );
}
