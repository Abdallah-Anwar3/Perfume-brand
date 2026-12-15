"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import NavLinks from "@/components/layout/NavLinks";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const Icon = isOpen ? X : Menu;

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
        className="p-2 text-brass"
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
