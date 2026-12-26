"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Initiatives", href: "/#initiatives" },
  { label: "People", href: "/#people" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isDarkPage = pathname === "/alumni";

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full backdrop-blur-[20px]">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[var(--nav-height)] max-w-[var(--container-canvas)] items-center justify-end px-6 py-6 md:px-16"
      >
        {/* Centered Brand Mark (Figma: x=900/1920, top=25px, 120x96) */}
        <Link
          href="/"
          aria-label="UI Visuals Home"
          className="absolute left-1/2 top-3 block h-16 w-20 -translate-x-1/2 shrink-0 sm:top-[25px] sm:h-16 sm:w-20"
        >
          <Image
            src={
              isDarkPage
                ? "/images/ui-visuals-logo-white.png"
                : "/images/ui-visuals-logo.png"
            }
            alt="UI Visuals"
            width={120}
            height={96}
            priority
            className="h-full w-full object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-[40px] md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.label === "People" && pathname === "/alumni") ||
              (item.label === "Initiatives" &&
                (pathname === "/events" || pathname.startsWith("/events/")));
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`font-sans text-xs font-normal leading-normal tracking-[0.02em] whitespace-nowrap transition-colors hover:text-brand-green ${
                    isActive
                      ? "text-brand-green"
                      : isDarkPage
                        ? "text-ink-inverse"
                        : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:text-brand-green md:hidden ${
            isDarkPage ? "text-ink-inverse" : "text-ink"
          }`}
        >
          <span className="sr-only">Toggle menu</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className={`border-t border-brand-green-border px-6 py-6 backdrop-blur-[20px] md:hidden ${
            isDarkPage ? "bg-surface-dark/95" : "bg-surface-light/95"
          }`}
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block font-sans text-base font-normal tracking-[0.02em] transition-colors hover:text-brand-green ${
                    isDarkPage ? "text-ink-inverse" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
