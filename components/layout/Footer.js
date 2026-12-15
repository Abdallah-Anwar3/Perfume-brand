import Link from "next/link";
import SocialLinks from "@/components/layout/SocialLinks";
import {
  COMMERCIAL_REGISTRY,
  DEVELOPER_NAME,
  PORTFOLIO_URL,
  RESPONSE_HOURS,
  SITE_NAME,
  TAX_ID,
  getFacebookPageUrl,
} from "@/lib/site";
import { getTrustPoints } from "@/lib/trust";
import { buildWhatsAppUrl, formatWhatsAppDisplay } from "@/lib/whatsapp";

const PAGE_LINKS = [
  { href: "/products", label: "المنتجات" },
  { href: "/about", label: "عننا" },
  { href: "/faq", label: "أسئلة شائعة" },
  { href: "/shipping-returns", label: "الشحن والاسترجاع" },
  { href: "/contact", label: "تواصل" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const trustPoints = getTrustPoints();
  const facebookUrl = getFacebookPageUrl();
  const legal = [
    COMMERCIAL_REGISTRY ? `السجل التجاري: ${COMMERCIAL_REGISTRY}` : null,
    TAX_ID ? `الرقم الضريبي: ${TAX_ID}` : null,
  ].filter(Boolean);

  return (
    <footer className="bg-deep px-4 pb-24 pt-12 text-cream">
      <div
        className={`mx-auto grid max-w-6xl gap-10 ${
          trustPoints.length > 0 || legal.length > 0 ? "md:grid-cols-4" : "md:grid-cols-3"
        }`}
      >
        <div>
          <p className="font-heading text-xl font-bold">{SITE_NAME}</p>
          {/* TODO(brand): one line about the brand. */}
          <p className="mt-3 text-sm leading-relaxed text-cream/70">
            عطور مختارة، والطلب عبر واتساب.
          </p>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="روابط مهمة">
          <h2 className="text-base font-bold">روابط مهمة</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            {PAGE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-brass">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold">تواصل</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-brass"
              >
                واتساب {formatWhatsAppDisplay()}
              </a>
            </li>
            {RESPONSE_HOURS && <li>{RESPONSE_HOURS}</li>}
            {facebookUrl && (
              <li>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-brass"
                >
                  صفحتنا على فيسبوك
                </a>
              </li>
            )}
          </ul>
        </div>

        {(trustPoints.length > 0 || legal.length > 0) && (
          <div>
            <h2 className="text-base font-bold">الثقة</h2>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              {trustPoints.map(({ key, Icon, label }) => (
                <li key={key} className="flex items-start gap-2">
                  <Icon className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            {legal.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs text-cream/60">
                {legal.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-forest pt-6 text-center text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
        <p>
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-brass"
          >
            تصميم وتطوير {DEVELOPER_NAME}
          </a>
        </p>
        <p>
          © {year} {SITE_NAME}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
