"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm md:text-base font-medium tracking-[0.25em] text-white hover:text-accent transition-colors"
            aria-label={`${siteConfig.name} home`}
          >
            ONE TELECOM
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-widest uppercase text-muted hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center px-5 py-2 text-xs tracking-widest uppercase border border-accent/50 text-accent hover:bg-accent hover:text-background transition-all duration-300"
            >
              Get Connected
            </Link>

            <button
              type="button"
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className="w-5 h-px bg-white" />
              <span className="w-5 h-px bg-white" />
              <span className="w-5 h-px bg-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-background flex flex-col transition-all duration-500",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <span className="text-sm tracking-[0.25em] text-white">
            ONE TELECOM
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="text-muted hover:text-white text-sm tracking-widest uppercase"
            aria-label="Close menu"
          >
            Close
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl tracking-[0.2em] uppercase text-white/90 hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 px-8 py-3 border border-accent text-accent text-sm tracking-widest uppercase hover:bg-accent hover:text-background transition-all"
          >
            Get Connected
          </Link>
        </nav>
      </div>
    </>
  );
}
