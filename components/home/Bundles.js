import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { BUNDLES } from "@/data/bundles";
import { formatPrice } from "@/lib/products";

export default function Bundles() {
  if (!BUNDLES.length) return null;

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading>باقات</SectionHeading>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BUNDLES.map((bundle) => {
          const message = `مرحبًا، أريد طلب باقة: ${bundle.name} بسعر ${formatPrice(bundle.price)}`;

          return (
            <li key={bundle.slug} className="flex flex-col rounded-2xl bg-beige p-3">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                {bundle.image ? (
                  <Image
                    src={bundle.image}
                    alt={bundle.name}
                    fill
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 90vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <h3 className="mt-3 font-bold">{bundle.name}</h3>
              {bundle.description && (
                <p className="mt-1 text-sm text-burgundy/85">{bundle.description}</p>
              )}
              <p className="mt-2 flex items-baseline gap-3">
                <span className="font-bold text-burgundy">{formatPrice(bundle.price)}</span>
                {bundle.oldPrice ? (
                  <del className="text-sm text-burgundy/85">{formatPrice(bundle.oldPrice)}</del>
                ) : null}
              </p>
              <WhatsAppButton
                message={message}
                source={`bundle:${bundle.slug}`}
                size="sm"
                className="mt-3 w-full"
              >
                اطلب على واتساب
              </WhatsAppButton>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
