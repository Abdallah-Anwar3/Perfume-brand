import Image from "next/image";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE_NAME } from "@/lib/site";

export default function Hero() {
  return (
    <section className="bg-deep text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <div className="order-2 text-center md:order-1 md:text-right">
          <h1 className="text-3xl font-bold leading-snug md:text-5xl md:leading-snug">
            عطر يحكي عنك قبل أن تتكلم
          </h1>
          <p className="mt-4 text-lg opacity-80">
            اختر عطرك المفضل واطلبه مباشرة عبر واتساب.
          </p>
          <WhatsAppButton source="hero" className="mt-8">اطلب على واتساب</WhatsAppButton>
        </div>
        <Image
          src="/hero.webp"
          alt={SITE_NAME}
          width={1200}
          height={1500}
          sizes="(min-width: 768px) 448px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="order-1 mx-auto aspect-square w-full md:aspect-[4/5] max-w-md rounded-2xl object-cover md:order-2"
        />
      </div>
    </section>
  );
}
