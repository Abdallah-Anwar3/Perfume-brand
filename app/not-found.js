import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="mb-6 text-3xl font-bold">الصفحة غير موجودة</h1>
      <Link
        href="/products"
        className="font-bold underline decoration-brass decoration-2 underline-offset-8"
      >
        تصفح المنتجات
      </Link>
    </div>
  );
}
