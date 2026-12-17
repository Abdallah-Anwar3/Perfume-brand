"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import NavLinks from "@/components/layout/NavLinks";

export default function MobileMenu({ categories = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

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

  const close = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="فتح القائمة"
        className="-mr-2 flex size-11 items-center justify-center text-gold"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>
      {/* Portal: the header's backdrop-blur would otherwise clip a fixed drawer to the header. */}
      {isOpen &&
        createPortal(
          <div className="fixed inset-0 z-50">
            <button
              type="button"
              aria-label="إغلاق القائمة"
              tabIndex={-1}
              onClick={close}
              className="drawer-backdrop absolute inset-0 bg-chocolate/60"
            />
            <nav
              id="mobile-menu"
              aria-label="القائمة الرئيسية"
              className="drawer-panel absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col overflow-y-auto bg-burgundy px-4 pb-6 text-cream shadow-xl"
            >
              <div className="flex h-16 items-center justify-between">
                <span className="font-heading text-lg font-bold text-gold">القائمة</span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    close();
                    buttonRef.current?.focus();
                  }}
                  aria-label="إغلاق القائمة"
                  className="-ml-2 flex size-11 items-center justify-center text-gold"
                >
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>
              <NavLinks onNavigate={close} />
              {categories.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-2 border-t border-chocolate/60 pt-3 pb-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <Link
                        href={`/products?category=${encodeURIComponent(category)}`}
                        onClick={close}
                        className="block rounded-full border border-gold/60 px-4 py-1.5 text-sm text-beige"
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
