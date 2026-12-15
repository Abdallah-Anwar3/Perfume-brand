import Link from "next/link";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLinks from "@/components/layout/NavLinks";
import { getCategories } from "@/lib/products";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const categories = getCategories();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 bg-deep text-cream">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="font-heading text-xl font-bold">
            {SITE_NAME}
          </Link>
          <nav className="hidden md:block">
            <NavLinks className="flex gap-8" />
          </nav>
          <MobileMenu categories={categories} />
        </div>
        {categories.length > 0 && (
          <nav aria-label="الفئات" className="hidden border-t border-forest/60 md:block">
            <ul className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-2 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="block py-1 text-cream/80 transition hover:text-brass"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
