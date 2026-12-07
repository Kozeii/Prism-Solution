"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-warm-white transition-colors duration-300 ${
        isScrolled
          ? "bg-charcoal shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <a
          href="#home"
          aria-label="Prism Solution home"
          className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold"
          onClick={closeMenu}
        >
          <Image
            src="/images/branding/prism-logo-light.png"
            alt="PRISM SOLUTION"
            width={1938}
            height={367}
            priority
            className="h-12 w-auto shrink-0"
          />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex lg:gap-8"
        >
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-sm text-sm font-medium text-warm-white/85 transition-colors hover:text-warm-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md bg-burnt-orange px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-amber-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold"
          >
            Start a Project
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md text-warm-white transition-colors hover:bg-warm-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-gold md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`absolute inset-x-0 top-full border-t border-warm-white/10 bg-charcoal px-6 pb-6 pt-3 shadow-xl md:hidden ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="rounded-sm py-3 text-sm font-medium text-warm-white/85 transition-colors hover:text-warm-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-md bg-burnt-orange px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-amber-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold"
          >
            Start a Project
          </a>
        </div>
      </nav>
    </header>
  );
}
