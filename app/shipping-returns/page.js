import TodoNote from "@/components/ui/TodoNote";
import { RETURN_WINDOW_DAYS, SHIPPING_NOTE } from "@/lib/site";

export const metadata = {
  title: "الشحن والاسترجاع",
  description: "تفاصيل الشحن والتوصيل والاسترجاع والاستبدال.",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-lg leading-loose">
      <h1 className="mb-8 text-3xl font-bold">الشحن والاسترجاع</h1>

      <section className="mb-10">
        <h2 className="mb-3 text-xl font-bold">الشحن والتوصيل</h2>
        {SHIPPING_NOTE ? (
          <p>{SHIPPING_NOTE}</p>
        ) : (
          <TodoNote>المحافظات التي تشحنون إليها، مدة الشحن، وتكلفته</TodoNote>
        )}
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-xl font-bold">الاسترجاع والاستبدال</h2>
        {/* TODO(brand): confirm the sealed-and-unused return condition */}
        {RETURN_WINDOW_DAYS ? (
          <p>
            يمكنك طلب الاسترجاع أو الاستبدال خلال {RETURN_WINDOW_DAYS} يومًا من
            استلام الطلب، بشرط أن يكون المنتج مغلقًا وغير مستخدم.
          </p>
        ) : (
          <TodoNote>مدة الاسترجاع وشروطها وحالة المنتج المطلوبة</TodoNote>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">إزاي تطلب؟</h2>
        <p>
          اختار العطر والحجم من صفحة المنتج، واضغط اطلب على واتساب. بنأكد معاك
          التفاصيل والدفع والشحن في نفس المحادثة.
        </p>
      </section>
    </div>
  );
}
