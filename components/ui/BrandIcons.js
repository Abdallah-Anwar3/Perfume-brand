import { siFacebook, siInstagram, siTiktok, siWhatsapp } from "simple-icons";

function BrandIcon({ icon, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  );
}

export function FacebookIcon(props) {
  return <BrandIcon icon={siFacebook} {...props} />;
}

export function InstagramIcon(props) {
  return <BrandIcon icon={siInstagram} {...props} />;
}

export function TikTokIcon(props) {
  return <BrandIcon icon={siTiktok} {...props} />;
}

export function WhatsAppIcon(props) {
  return <BrandIcon icon={siWhatsapp} {...props} />;
}

// Plain "in" mark drawn from basic shapes (simple-icons no longer ships LinkedIn).
export function LinkedInIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="6.5" cy="6" r="2" />
      <rect x="4.9" y="9.5" width="3.2" height="9.5" rx=".4" />
      <path d="M10 9.5h3v1.4c.6-1 1.8-1.7 3.4-1.7 2.8 0 3.6 1.8 3.6 4.4V19h-3.1v-4.7c0-1.2-.3-2-1.5-2-1.2 0-1.9.8-1.9 2.1V19H10z" />
    </svg>
  );
}
