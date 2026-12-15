"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import NavLinks from "@/components/layout/NavLinks";

export default function MobileMenu() {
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
        className="-mr-2 flex size-11 items-center justify-center text-brass"
      >
        <Icon className="size-6" aria-hidden="true" />
      </button>
      {isOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-t border-forest bg-deep px-4 py-2"
        >
          <NavLinks onNavigate={() => setIsOpen(false)} />
        </nav>
      )}
    </div>
  );
}
