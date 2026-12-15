"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const isProductPage = /^\/products\/[^/]+\/?$/.test(pathname);

  if (isProductPage) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا على واتساب"
      onClick={() => trackWhatsAppClick("floating")}
      className="fixed bottom-5 left-5 z-30 flex size-14 items-center justify-center rounded-full bg-brass text-deep shadow-lg transition hover:scale-105"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
