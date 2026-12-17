import BrandStory from "@/components/home/BrandStory";
import Bundles from "@/components/home/Bundles";
import CategoryCircles from "@/components/home/CategoryCircles";
import ClosingCta from "@/components/home/ClosingCta";
import CollectionShowcase from "@/components/home/CollectionShowcase";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import GiftSetsShowcase from "@/components/home/GiftSetsShowcase";
import Hero from "@/components/home/Hero";
import ScentFinder from "@/components/home/ScentFinder";
import ServiceStrip from "@/components/home/ServiceStrip";
import WhyUs from "@/components/home/WhyUs";
import { getCategories, getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceStrip />
      <CategoryCircles categories={getCategories()} />
      <CollectionShowcase />
      <FeaturedProducts products={getFeaturedProducts()} />
      <GiftSetsShowcase />
      <ScentFinder />
      <Bundles />
      <BrandStory />
      <WhyUs />
      <ClosingCta />
    </>
  );
}
