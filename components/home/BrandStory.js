import Image from "next/image";
import Link from "next/link";
import { STORY_IMAGE } from "@/data/story";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function BrandStory() {
  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-14">
      {STORY_IMAGE ? (
        <div className="relative mb-10 aspect-[21/9] overflow-hidden rounded-2xl bg-beige">
          <Image
            src={STORY_IMAGE}
            alt={SITE_NAME}
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className={STORY_IMAGE ? "max-w-2xl" : "mx-auto max-w-2xl rounded-3xl border border-chocolate/15 bg-beige/60 px-6 py-10 text-center sm:px-10"}>
        <p className="text-sm font-bold text-burgundy">عن {SITE_NAME}</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">{SITE_TAGLINE}</h2>
        {/* TODO(brand): replace with the real brand story: who picks the perfumes and how. */}
        <p className="mt-4 leading-loose text-burgundy/85">
          الطلب كله بيتم عبر واتساب: تختار العطر والحجم، بنأكد معاك التفاصيل، وبعدها بنشحن
          الطلب.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block font-bold underline decoration-gold decoration-2 underline-offset-8"
        >
          اقرأ عننا
        </Link>
      </div>
    </section>
  );
}
