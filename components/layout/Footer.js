import Link from "next/link";
import SocialLinks from "@/components/layout/SocialLinks";
import { DEVELOPER_NAME, PORTFOLIO_URL, SITE_NAME } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-deep px-4 pb-24 pt-10 text-center text-cream">
      <p className="mb-5 font-heading text-xl font-bold">{SITE_NAME}</p>
      <SocialLinks />
      <nav className="my-6">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <li><Link href="/products" className="transition hover:text-brass">المنتجات</Link></li>
          <li><Link href="/faq" className="transition hover:text-brass">أسئلة شائعة</Link></li>
          <li><Link href="/shipping-returns" className="transition hover:text-brass">الشحن والاسترجاع</Link></li>
          <li><Link href="/contact" className="transition hover:text-brass">تواصل</Link></li>
        </ul>
      </nav>
      <p className="mt-6 text-sm">
        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-brass"
        >
          تصميم وتطوير {DEVELOPER_NAME}
        </a>
      </p>
      <p className="mt-2 text-sm opacity-70">
        © {year} {SITE_NAME}. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}
