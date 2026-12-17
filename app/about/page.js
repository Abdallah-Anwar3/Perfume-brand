import { PAYMENT_NOTE, SHIPPING_NOTE, SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "عننا",
  description: `${SITE_NAME}: عطور من إبراق، والطلب عبر واتساب.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-lg leading-loose">
      <h1 className="mb-6 text-3xl font-bold">عن {SITE_NAME}</h1>
      <p data-reveal>
        {SITE_NAME} متجر عطور نقدّم فيه عطورًا من إبراق، مختارة بعناية
        لتبقى معك.
      </p>
      <h2 data-reveal className="mt-10 mb-3 text-xl font-bold">إزاي بنشتغل</h2>
      <p data-reveal>
        الطلب كله بيتم عبر واتساب: تختار العطر والحجم، بنأكد معاك التفاصيل،
        وبعدها نشحن الطلب.
      </p>
      <h2 data-reveal className="mt-10 mb-3 text-xl font-bold">الشحن والدفع</h2>
      <ul data-reveal className="list-inside list-disc">
        <li>{SHIPPING_NOTE}</li>
        <li>{PAYMENT_NOTE}</li>
      </ul>
    </div>
  );
}
