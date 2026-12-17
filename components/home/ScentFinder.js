"use client";

import { RotateCcw, ShoppingBag, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import PriceTag from "@/components/ui/PriceTag";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { BLUR_PLACEHOLDER } from "@/lib/images";
import {
  getAllNotes,
  getAllProducts,
  getDefaultVariant,
  getStartingPrice,
  normalizeSearchText,
} from "@/lib/products";
import { buildQuizMessage } from "@/lib/whatsapp";

const SCENT_OPTIONS = [
  { id: "floral", label: "زهري وناعم", families: ["زهري"], keywords: ["ورد", "ياسمين", "زنبق", "فاوانيا"] },
  { id: "tobacco", label: "تبغي ودافئ", families: ["تبغي"], keywords: ["تبغ", "توباكو", "كاكاو", "قرفه"] },
  { id: "oriental", label: "شرقي وعنبري", families: ["شرقي", "عنبري"], keywords: ["عنبر", "زعفران", "فانيليا", "بخور"] },
  { id: "woody", label: "خشبي وفخم", families: ["خشبي"], keywords: ["عود", "صندل", "ارز", "باتشولي", "جلد"] },
  { id: "musky", label: "مسكي ونظيف", families: ["مسكي"], keywords: ["مسك", "بودر", "لافندر", "لوز"] },
  { id: "fresh", label: "فاكهي ومنعش", families: ["فواكه", "مائي"], keywords: ["مائيه", "برغموت", "توت", "اناناس", "حمضيات"] },
];

const OCCASION_OPTIONS = [
  { id: "daily", label: "يومي وصباحي" },
  { id: "evening", label: "سهرة ومناسبات" },
  { id: "gift", label: "هدية فاخرة" },
];

const BUDGET_OPTIONS = [
  { id: "under1600", label: "حتى 1,500 ج.م", min: 0, max: 1600 },
  { id: "mid", label: "1,500 – 2,000 ج.م", min: 1500, max: 2100 },
  { id: "premium", label: "بوكسات ومختارات (+2,000 ج.م)", min: 2000, max: Infinity },
];

function scoreProduct(product, scentOpt, occasionId, budgetOpt) {
  let score = 0;
  const price = getStartingPrice(product);
  const notesText = normalizeSearchText(
    [product.description, ...getAllNotes(product)].filter(Boolean).join(" "),
  );

  if (scentOpt) {
    if (scentOpt.families.includes(product.family)) score += 6;
    const kwHits = scentOpt.keywords.filter((kw) => notesText.includes(kw)).length;
    score += Math.min(kwHits * 1.5, 4.5);
  }

  if (occasionId === "gift") {
    if (product.collection === "sets") score += 7;
    if (product.featured) score += 2;
  } else if (occasionId === "daily") {
    if (product.collection === "musk" || ["زهري", "مائي", "فواكه"].includes(product.family)) {
      score += 3.5;
    }
  } else if (occasionId === "evening") {
    if (["تبغي", "خشبي", "شرقي", "عنبري"].includes(product.family) || product.collection === "tobacco") {
      score += 3.5;
    }
  }

  if (budgetOpt) {
    if (price >= budgetOpt.min && price <= budgetOpt.max) {
      score += 4;
    } else if (budgetOpt.id === "under1600" && price <= 1850) {
      score += 1;
    }
  }

  if (product.featured) score += 1;
  return score;
}

export default function ScentFinder() {
  const { addToCart } = useStore();
  const [scentId, setScentId] = useState(null);
  const [occasionId, setOccasionId] = useState(null);
  const [budgetId, setBudgetId] = useState(null);

  const allProducts = useMemo(() => getAllProducts(), []);
  const scentOpt = SCENT_OPTIONS.find((item) => item.id === scentId) ?? null;
  const occasionOpt = OCCASION_OPTIONS.find((item) => item.id === occasionId) ?? null;
  const budgetOpt = BUDGET_OPTIONS.find((item) => item.id === budgetId) ?? null;

  const hasSelection = Boolean(scentId || occasionId || budgetId);

  const recommendations = useMemo(() => {
    if (!hasSelection) return [];
    return [...allProducts]
      .map((product) => ({
        product,
        score: scoreProduct(product, scentOpt, occasionId, budgetOpt),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.product);
  }, [allProducts, hasSelection, scentOpt, occasionId, budgetOpt]);

  const reset = () => {
    setScentId(null);
    setOccasionId(null);
    setBudgetId(null);
  };

  return (
    <section
      id="scent-finder"
      data-reveal
      className="mx-auto max-w-6xl px-4 py-14"
    >
      <div className="rounded-3xl border border-gold/60 bg-beige p-6 shadow-sm sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-burgundy text-gold">
            <Sparkles className="size-5" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-bold md:text-3xl">مستشار العطور — اختار عطرك المناسب</h2>
          <p className="mt-2 text-sm text-burgundy/85 sm:text-base">
            حدّد ذوقك والمناسبة والميزانية، وهنرشّحلك أقرب 3 عطور من مجموعتنا فورًا.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div>
            <p className="mb-3 font-heading text-sm font-bold text-burgundy">
              1. الطابع المفضل
            </p>
            <div className="flex flex-wrap gap-2">
              {SCENT_OPTIONS.map((option) => {
                const active = scentId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setScentId(active ? null : option.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                      active
                        ? "border-gold bg-burgundy font-bold text-cream"
                        : "border-chocolate/30 bg-cream text-burgundy hover:bg-burgundy/10"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-3 font-heading text-sm font-bold text-burgundy">
              2. الاستخدام والمناسبة
            </p>
            <div className="flex flex-wrap gap-2">
              {OCCASION_OPTIONS.map((option) => {
                const active = occasionId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setOccasionId(active ? null : option.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                      active
                        ? "border-gold bg-burgundy font-bold text-cream"
                        : "border-chocolate/30 bg-cream text-burgundy hover:bg-burgundy/10"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-3 font-heading text-sm font-bold text-burgundy">
              3. الميزانية
            </p>
            <div className="flex flex-wrap gap-2">
              {BUDGET_OPTIONS.map((option) => {
                const active = budgetId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBudgetId(active ? null : option.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                      active
                        ? "border-gold bg-burgundy font-bold text-cream"
                        : "border-chocolate/30 bg-cream text-burgundy hover:bg-burgundy/10"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {hasSelection && (
          <div className="mt-8 border-t border-chocolate/15 pt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-lg font-bold">ترشيحاتنا لك</h3>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-burgundy/80 underline underline-offset-4 hover:text-burgundy"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                إعادة الاختيار
              </button>
            </div>

            <ul className="grid gap-4 sm:grid-cols-3">
              {recommendations.map((product) => {
                const variant = getDefaultVariant(product);
                const image = product.images?.[0];
                const topNotes = getAllNotes(product).slice(0, 3);

                return (
                  <li
                    key={product.slug}
                    className="flex flex-col rounded-2xl border border-chocolate/15 bg-cream p-3.5 shadow-xs"
                  >
                    <Link href={`/products/${product.slug}`} className="flex items-center gap-3">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white">
                        {image && (
                          <Image
                            src={image.thumb}
                            alt={product.name}
                            fill
                            placeholder="blur"
                            blurDataURL={BLUR_PLACEHOLDER}
                            sizes="80px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-sm font-bold leading-snug hover:underline">
                          {product.name}
                        </p>
                        {product.family && (
                          <p className="mt-0.5 text-xs text-burgundy/75">{product.family}</p>
                        )}
                        {variant && (
                          <div className="mt-1">
                            <PriceTag price={variant.price} oldPrice={variant.oldPrice} />
                          </div>
                        )}
                      </div>
                    </Link>

                    {topNotes.length > 0 && (
                      <p className="mt-2.5 text-xs text-burgundy/80">
                        أبرز النوتات: {topNotes.join("، ")}
                      </p>
                    )}

                    <div className="mt-auto flex gap-2 pt-3">
                      {variant && (
                        <button
                          type="button"
                          onClick={() => addToCart(product, variant, 1)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-gold bg-burgundy px-3 py-2 text-xs font-bold text-cream transition hover:bg-chocolate"
                        >
                          <ShoppingBag className="size-3.5" aria-hidden="true" />
                          أضف للسلة
                        </button>
                      )}
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center justify-center rounded-full border border-burgundy/40 px-3.5 py-2 text-xs font-bold text-burgundy transition hover:bg-beige"
                      >
                        التفاصيل
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 text-center">
              <WhatsAppButton
                message={buildQuizMessage({
                  scentLabel: scentOpt?.label,
                  occasionLabel: occasionOpt?.label,
                  budgetLabel: budgetOpt?.label,
                  picks: recommendations,
                })}
                source="scent-finder"
                size="sm"
              >
                استشرنا على واتساب بهذه التفضيلات
              </WhatsAppButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
