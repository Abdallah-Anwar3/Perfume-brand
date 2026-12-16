"use client";

import { useEffect, useState } from "react";

// Slimmer, slightly translucent bar once the page is scrolled; full size at the top.
export default function StickyHeader({ children }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="group sticky top-0 z-40 bg-burgundy text-cream transition-[background-color,box-shadow] duration-300 data-[scrolled=true]:bg-burgundy/95 data-[scrolled=true]:shadow-md data-[scrolled=true]:backdrop-blur"
    >
      {children}
    </header>
  );
}
