import { PAYMENT_NOTE, SHIPPING_NOTE } from "@/lib/site";

export const metadata = {
  title: "أسئلة شائعة",
  description: "أسئلة متكررة عن الطلب والشحن والدفع.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "إزاي أطلب؟",
    answer:
      "افتح صفحة المنتج، اختار الحجم، واضغط اطلب على واتساب. الرسالة بتوصلنا وفيها اسم العطر والحجم والسعر، وبنأكد معاك التفاصيل والدفع.",
  },
  {
    question: "بتشحنوا لمين؟",
    answer: `${SHIPPING_NOTE}.`,
  },
  {
    question: "الدفع بيتم إزاي؟",
    answer: `${PAYMENT_NOTE}.`,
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
            className="rounded-xl border border-chocolate/20 bg-beige p-4"
          >
            <summary className="cursor-pointer font-bold">{item.question}</summary>
            <div className="mt-3 leading-loose">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
