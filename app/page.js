import BrandStory from "@/components/home/BrandStory";
import Bundles from "@/components/home/Bundles";
import CategoryCircles from "@/components/home/CategoryCircles";
import ClosingCta from "@/components/home/ClosingCta";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import ServiceStrip from "@/components/home/ServiceStrip";
import WhyUs from "@/components/home/WhyUs";
import { getCategories, getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryCircles categories={getCategories()} />
      <FeaturedProducts products={getFeaturedProducts()} />
      <ServiceStrip />
      <Bundles />
      <BrandStory />
      <WhyUs />
      <ClosingCta />
    </>
  );
}
