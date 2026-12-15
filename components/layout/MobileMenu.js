"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NavLinks from "@/components/layout/NavLinks";

export default function MobileMenu({ categories = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const Icon = isOpen ? X : Menu;

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
        className="-mr-2 flex size-11 items-center justify-center text-gold"
      >
        <Icon className="size-6" aria-hidden="true" />
      </button>
      {isOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-chocolate bg-burgundy px-4 py-2"
        >
          <NavLinks onNavigate={() => setIsOpen(false)} />
          {categories.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2 border-t border-chocolate/60 pt-3 pb-2">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-full border border-gold/60 px-4 py-1.5 text-sm text-beige"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      )}
    </div>
  );
}
