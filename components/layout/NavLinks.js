"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/navigation";

export default function NavLinks({ className = "", onNavigate }) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {NAV_LINKS.map(({ href, label }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`block py-2 transition hover:text-brass ${isActive ? "text-brass" : ""}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
