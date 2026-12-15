import { MessageCircle, Sparkles, Tag } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const POINTS = [
  {
    Icon: MessageCircle,
    title: "طلب سهل",
    text: "رسالة واحدة على واتساب تكفي لتأكيد طلبك.",
  },
  {
    Icon: Tag,
    title: "أسعار واضحة",
    text: "السعر والخصم ظاهران أمامك على كل منتج.",
  },
  {
    Icon: Sparkles,
    title: "نساعدك تختار",
    text: "أخبرنا بذوقك ونرشح لك ما يناسبك.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-forest px-4 py-14 text-cream">
      <SectionHeading>لماذا نحن</SectionHeading>
      <ul className="mx-auto grid max-w-5xl gap-8 text-center md:grid-cols-3">
        {POINTS.map(({ Icon, title, text }) => (
          <li key={title}>
            <Icon className="mx-auto size-9 text-brass" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold">{title}</h3>
            <p className="mt-2 opacity-80">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
