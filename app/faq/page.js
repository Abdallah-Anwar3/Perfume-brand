import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { ORIGINAL_GUARANTEE, PAYMENT_NOTE, RESPONSE_HOURS, SHIPPING_NOTE } from "@/lib/site";

export const metadata = {
  title: "أسئلة شائعة",
  description: "أسئلة متكررة عن الطلب والشحن والدفع والعطور في أثر العود.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "إزاي أطلب؟",
    answer:
      "يمكنك الطلب مباشرة من صفحة أي عطر بالضغط على «اطلب على واتساب»، أو إضافة أكثر من عطر إلى سلة الطلب وإرسالهم معًا في رسالة واتساب واحدة.",
  },
  ...(ORIGINAL_GUARANTEE
    ? [
        {
          question: "هل العطور أصلية؟",
          answer: "نعم، جميع العطور المتوفرة في أثر العود أصلية 100%.",
        },
      ]
    : []),
  {
    question: "بتشحنوا لمين؟",
    answer: `${SHIPPING_NOTE}.`,
  },
  {
    question: "الدفع بيتم إزاي؟",
    answer: `${PAYMENT_NOTE}.`,
  },
  ...(RESPONSE_HOURS
    ? [
        {
          question: "مواعيد الرد على الرسائل إيه؟",
          answer: `${RESPONSE_HOURS}.`,
        },
      ]
    : []),
  {
    question: "إزاي أعرف العطر المناسب ليا؟",
    answer:
      "يمكنك استخدام «مستشار العطور» في الصفحة الرئيسية لتحديد ذوقك والمناسبة، أو مراسلتنا مباشرة على واتساب وهنرشّحلك أقرب اختيار متوفر.",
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
      text: item.answer,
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
        {faqs.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="rounded-xl border border-chocolate/20 bg-beige p-4"
          >
            <summary className="cursor-pointer font-bold">{item.question}</summary>
            <div className="mt-3 leading-loose">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-gold/50 bg-beige p-6 text-center">
        <p className="font-heading text-lg font-bold">عندك سؤال تاني؟</p>
        <p className="mt-1 text-sm text-burgundy/85">
          تواصل معنا مباشرة على واتساب وسنرد عليك فورًا.
        </p>
        <WhatsAppButton source="faq" size="sm" className="mt-4">
          راسلنا على واتساب
        </WhatsAppButton>
      </div>
    </div>
  );
}
