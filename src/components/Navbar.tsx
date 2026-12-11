"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { PlayIcon } from "@/components/Icons";
import { NAV_LINKS, SITE_BRAND } from "@/data/landingData";

export { PlayIcon };

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e4e7]/80 bg-white/75 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-3.5 sm:px-8 lg:px-12">
        <BrandLogo />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-[13.5px] font-semibold text-[#52525b] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#6851f7]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_BRAND.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_8px_20px_rgba(104,81,247,0.25)] transition-opacity hover:opacity-95 sm:text-[13px]"
          >
            <PlayIcon className="h-3 w-3" />
            <span>Download App</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e4e4e7] bg-[#f8f9fc] text-[#18181b] md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              {mobileOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e4e4e7] bg-white px-4 py-3 md:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1 text-sm font-semibold text-[#52525b]"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-[#f8f9fc] hover:text-[#6851f7]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
