import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import HeaderActions from "@/components/layout/HeaderActions";
import MobileMenu from "@/components/layout/MobileMenu";
import StickyHeader from "@/components/layout/StickyHeader";
import NavLinks from "@/components/layout/NavLinks";
import { getCategories } from "@/lib/products";

export default function Header() {
  const categories = getCategories();

  return (
    <>
      <AnnouncementBar />
      <StickyHeader>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-300 group-data-[scrolled=true]:h-12">
          <Link href="/" className="block shrink-0">
            <Image
              src="/brand/logo-header-gold.png"
              alt="أثر العود"
              width={100}
              height={40}
              className="h-10 w-auto transition-[height] duration-300 group-data-[scrolled=true]:h-8"
            />
          </Link>
          <nav className="hidden md:block">
            <NavLinks className="flex gap-8" />
          </nav>
          <div className="flex items-center gap-1">
            <HeaderActions />
            <MobileMenu categories={categories} />
          </div>
        </div>
        {categories.length > 0 && (
          <nav
            aria-label="الفئات"
            className="hidden border-t border-chocolate/60 transition-[max-height,opacity] duration-300 group-data-[scrolled=true]:max-h-0 group-data-[scrolled=true]:overflow-hidden group-data-[scrolled=true]:border-0 group-data-[scrolled=true]:opacity-0 md:block md:max-h-16"
          >
            <ul className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-2 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="block py-1 text-beige transition hover:text-cream hover:underline"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </StickyHeader>
    </>
  );
}
