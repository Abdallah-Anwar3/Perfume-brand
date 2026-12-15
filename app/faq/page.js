import TodoNote from "@/components/ui/TodoNote";
import { RETURN_WINDOW_DAYS, SHIPPING_NOTE } from "@/lib/site";

export const metadata = {
  title: "أسئلة شائعة",
  description: "أسئلة متكررة عن الطلب والشحن والاسترجاع.",
  alternates: { canonical: "/faq" },
};

// TODO(brand): confirm the shipping-cost and payment claims in the answers below.
const faqs = [
  {
    question: "إزاي أطلب؟",
    answer:
      "افتح صفحة المنتج، اختار الحجم، واضغط اطلب على واتساب. الرسالة بتوصلنا وفيها اسم العطر والحجم والسعر، وبنأكد معاك التفاصيل والدفع.",
  },
  {
    question: "هل الأسعار بتشمل الشحن؟",
    answer:
      "السعر المعروض هو سعر العطر فقط، والشحن بيتحدد حسب المحافظة. راسلنا على واتساب قبل الطلب وهنقولك تكلفة الشحن بالظبط.",
  },
  {
    question: "بتشحنوا لمين؟",
    answer: null,
    todo: "المحافظات التي تشحنون إليها ومدة الشحن",
  },
  {
    question: "هل يمكن الاسترجاع أو الاستبدال؟",
    answer: null,
    todo: "مدة الاسترجاع وشروطها",
  },
  {
    question: "إزاي أعرف العطر المناسب ليا؟",
    answer:
      "ابعتلنا على واتساب نوع العطور اللي بتحبها والمناسبة اللي بتدور عليها، وهنرشحلك أقرب اختيار متوفر.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer ?? "TODO(brand): لم تُكتب الإجابة بعد.",
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <h1 className="mb-8 text-3xl font-bold">أسئلة شائعة</h1>
      <div className="grid gap-4">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="rounded-xl border border-forest/20 bg-white/40 p-4"
          >
            <summary className="cursor-pointer font-bold">{item.question}</summary>
            <div className="mt-3 leading-loose">
              {item.answer ? (
                <p>{item.answer}</p>
              ) : (
                <TodoNote>{item.todo}</TodoNote>
              )}
            </div>
          </details>
        ))}
      </div>
      {SHIPPING_NOTE ? <p className="mt-6 text-sm">{SHIPPING_NOTE}</p> : null}
      {RETURN_WINDOW_DAYS ? (
        <p className="mt-2 text-sm">
          مدة الاسترجاع: {RETURN_WINDOW_DAYS} يومًا.
        </p>
      ) : null}
    </div>
  );
}
