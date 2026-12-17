import { PAYMENT_NOTE, SHIPPING_NOTE } from "@/lib/site";

export const metadata = {
  title: "الشحن والدفع",
  description: `${SHIPPING_NOTE}. ${PAYMENT_NOTE}.`,
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-lg leading-loose">
      <h1 className="mb-8 text-3xl font-bold">الشحن والدفع</h1>

      <section className="mb-10" data-reveal>
        <h2 className="mb-3 text-xl font-bold">الشحن</h2>
        <p>{SHIPPING_NOTE}.</p>
      </section>

      <section className="mb-10" data-reveal>
        <h2 className="mb-3 text-xl font-bold">الدفع</h2>
        <p>{PAYMENT_NOTE}.</p>
      </section>

      <section data-reveal>
        <h2 className="mb-3 text-xl font-bold">إزاي تطلب؟</h2>
        <p>
          اختار العطر والحجم من صفحة المنتج، واضغط اطلب على واتساب. بنأكد معاك
          التفاصيل في نفس المحادثة.
        </p>
      </section>
    </div>
  );
}
