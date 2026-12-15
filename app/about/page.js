import TodoNote from "@/components/ui/TodoNote";
import { SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "عننا",
  description: `قصة ${SITE_NAME} وما يميز عطورها.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-lg leading-loose">
      <h1 className="mb-6 text-3xl font-bold">عن {SITE_NAME}</h1>
      <TodoNote>قصة العلامة: كيف بدأت، ومين اللي بيختار العطور.</TodoNote>
      <h2 className="mt-10 mb-3 text-xl font-bold">إيه اللي يميزنا</h2>
      <TodoNote>ثلاث نقاط قصيرة عن الخامات، الثبات، وطريقة اختيار العطور.</TodoNote>
      <h2 className="mt-10 mb-3 text-xl font-bold">إزاي بنشتغل</h2>
      <p>
        الطلب كله بيتم عبر واتساب: تختار العطر والحجم، بنأكد معاك التفاصيل،
        وبعدها بنشحن الطلب.
      </p>
    </div>
  );
}
