import ClosingCta from "@/components/home/ClosingCta";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import { getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts products={getFeaturedProducts()} />
      <WhyUs />
      <ClosingCta />
    </>
  );
}
