import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function ClosingCta() {
  return (
    <section data-reveal className="px-4 py-16 text-center">
      <SectionHeading>محتار تختار إيه؟</SectionHeading>
      <p className="mb-8 text-lg">راسلنا ونساعدك توصل للعطر المناسب.</p>
      <WhatsAppButton source="closing-cta">تواصل معنا على واتساب</WhatsAppButton>
    </section>
  );
}
