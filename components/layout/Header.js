import Link from "next/link";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLinks from "@/components/layout/NavLinks";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-deep text-cream">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-heading text-xl font-bold">
          {SITE_NAME}
        </Link>
        <nav className="hidden md:block">
          <NavLinks className="flex gap-8" />
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
