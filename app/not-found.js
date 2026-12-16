import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "الصفحة غير موجودة" };

export default function NotFound() {
  return (
    <div className="px-4 py-20 text-center">
      <Image
        src="/brand/logo-header-burgundy.png"
        alt="أثر العود"
        width={150}
        height={60}
        className="mx-auto mb-8 h-14 w-auto"
      />
      <p className="mb-2 font-heading text-6xl font-extrabold text-burgundy/25" aria-hidden="true">
        404
      </p>
      <h1 className="mb-3">الصفحة غير موجودة</h1>
      <p className="mb-8">ربما تغيّر الرابط، أو لم تعد الصفحة متاحة.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="rounded-full border border-gold bg-burgundy px-6 py-2.5 font-bold text-cream transition hover:bg-chocolate"
        >
          تصفح المنتجات
        </Link>
        <Link
          href="/"
          className="rounded-full border border-burgundy px-6 py-2.5 font-bold transition hover:bg-beige"
        >
          الصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
