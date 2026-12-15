"use client";

import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppButton({
  message,
  source = "unknown",
  children,
  className = "",
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source)}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-bold text-deep transition hover:brightness-110 ${className}`}
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      {children}
    </a>
  );
}
