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
