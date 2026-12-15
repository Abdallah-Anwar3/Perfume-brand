export function trackWhatsAppClick(source) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "whatsapp_click", source });

  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", { source });
  }
}
