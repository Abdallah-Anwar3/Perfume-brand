import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-x-clip bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 md:gap-10 md:py-12 lg:py-16">
        <div className="order-1 flex justify-center md:order-2 md:col-span-6">
          <Image
            src="/products/p7.webp"
            alt="زجاجة عطر بلاس روز من أثر العود"
            width={1000}
            height={1000}
            priority
            quality={80}
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 45vw, 260px"
            className="-my-3 h-auto w-full max-w-[260px] select-none object-contain mix-blend-multiply sm:max-w-[320px] md:-my-6 md:max-w-[440px] lg:max-w-[500px]"
          />
        </div>

        <div className="order-2 flex flex-col items-center text-center md:order-1 md:col-span-6 md:items-start md:text-right">
          <p className="font-heading text-base font-medium text-chocolate/85 sm:text-lg">
            عطور شرقية مختارة
          </p>
          <span
            aria-hidden="true"
            className="mt-2 h-0.5 w-12 rounded-full bg-gold"
          />

          <h1 className="mt-4 font-heading text-5xl font-extrabold leading-tight text-burgundy sm:text-6xl lg:text-7xl">
            أثر العود
          </h1>

          <p className="mt-4 max-w-md text-lg leading-relaxed text-chocolate/90 sm:text-xl lg:text-2xl">
            عطور مختارة بعناية، تفضل معاك
          </p>

          <Link
            href="/products"
            className="mt-7 inline-flex items-center justify-center rounded-full border border-gold bg-burgundy px-9 py-3.5 font-heading text-base font-bold text-cream shadow-sm transition hover:bg-chocolate sm:text-lg"
          >
            اتفرج على العطور
          </Link>

          <ul className="mt-7 space-y-1 text-sm leading-relaxed text-chocolate/80 sm:text-base">
            <li>شحن لكل المحافظات</li>
            <li>ديبوزت عند الطلب</li>
            <li>والباقي عند الاستلام</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
