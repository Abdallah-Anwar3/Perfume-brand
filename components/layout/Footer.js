import { Globe } from "lucide-react";
import Link from "next/link";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { DEVELOPER_LINKS, DEVELOPER_NAME } from "@/lib/developer";
import { getCollections } from "@/lib/collections";
import SocialLinks from "@/components/layout/SocialLinks";
import {
  COMMERCIAL_REGISTRY,
  RESPONSE_HOURS,
  SITE_NAME,
  TAX_ID,
  getFacebookPageUrl,
} from "@/lib/site";
import { getTrustPoints } from "@/lib/trust";
import { buildWhatsAppUrl, formatWhatsAppDisplay } from "@/lib/whatsapp";

const DEV_ICONS = {
  whatsapp: WhatsAppIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  portfolio: Globe,
};

const PAGE_LINKS = [
  { href: "/products", label: "المنتجات" },
  { href: "/collections", label: "الأقسام" },
  { href: "/about", label: "عننا" },
  { href: "/faq", label: "أسئلة شائعة" },
  { href: "/shipping", label: "الشحن والدفع" },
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
    <footer data-reveal className="bg-burgundy px-4 pb-24 pt-12 text-cream">
      <div
        className={`mx-auto grid max-w-6xl gap-10 ${
          trustPoints.length > 0 || legal.length > 0
            ? "sm:grid-cols-2 lg:grid-cols-5"
            : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        <div>
          <p className="font-heading text-xl font-bold">{SITE_NAME}</p>
          {/* TODO(brand): one line about the brand. */}
          <p className="mt-3 text-sm leading-relaxed text-cream/80">
            عطور مختارة، والطلب عبر واتساب.
          </p>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="الأقسام">
          <h2 className="text-base font-bold">الأقسام</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            {getCollections().map(({ slug, nameAr }) => (
              <li key={slug}>
                <Link
                  href={`/collections/${slug}`}
                  className="transition hover:text-cream hover:underline"
                >
                  {nameAr}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="روابط مهمة">
          <h2 className="text-base font-bold">روابط مهمة</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            {PAGE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-cream hover:underline">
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
                className="transition hover:text-cream hover:underline"
              >
                واتساب{" "}
                <span dir="ltr" className="inline-block">
                  {formatWhatsAppDisplay()}
                </span>
              </a>
            </li>
            {RESPONSE_HOURS && <li>{RESPONSE_HOURS}</li>}
            {facebookUrl && (
              <li>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cream hover:underline"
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
                  <Icon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            {legal.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs text-cream/80">
                {legal.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-chocolate pt-6 text-center text-sm text-cream/80">
        <p>
          © {year} {SITE_NAME}. جميع الحقوق محفوظة.
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-cream/70">
          <span>تصميم وتطوير {DEVELOPER_NAME}</span>
          <ul className="flex items-center">
            {DEVELOPER_LINKS.map(({ key, label, href }) => {
              const Icon = DEV_ICONS[key];
              return (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex size-9 items-center justify-center rounded-full transition hover:text-cream"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
