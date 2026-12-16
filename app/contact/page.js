import Link from "next/link";
import ContactChannels from "@/components/contact/ContactChannels";
import { RESPONSE_HOURS, WHATSAPP_NUMBER } from "@/lib/site";
import { formatWhatsAppDisplay } from "@/lib/whatsapp";

export const metadata = {
  title: "تواصل",
  description: "راسلنا على واتساب للطلب أو الاستفسار.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="mb-4 text-3xl font-bold">تواصل معنا</h1>
      <p className="mb-6 text-lg">
        للطلب أو الاستفسار، واتساب هو أسرع طريقة للوصول إلينا.
      </p>
      {WHATSAPP_NUMBER ? (
        <p className="mb-2 text-2xl font-bold" dir="ltr">
          {formatWhatsAppDisplay()}
        </p>
      ) : null}
      {RESPONSE_HOURS ? (
        <p className="mb-10 text-sm text-burgundy/85">مواعيد الرد: {RESPONSE_HOURS}</p>
      ) : (
        <div className="mb-10" />
      )}
      <ContactChannels />
      <p className="mt-10 flex flex-wrap justify-center gap-6 text-sm">
        <Link href="/faq" className="font-bold underline decoration-burgundy decoration-2 underline-offset-8">
          أسئلة شائعة
        </Link>
        <Link href="/shipping" className="font-bold underline decoration-burgundy decoration-2 underline-offset-8">
          الشحن والدفع
        </Link>
      </p>
    </div>
  );
}
