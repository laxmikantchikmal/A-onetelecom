"use client";

import { heroContent } from "@/lib/config";
import Link from "next/link";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-5 md:px-8"
      aria-label="Hero"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.1]">
          {heroContent.headline}
        </h1>
        <p className="mt-6 md:mt-8 text-base md:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
          {heroContent.subheadline}
        </p>
        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/#solutions"
            className="group relative px-8 py-3.5 text-xs tracking-[0.2em] uppercase bg-accent text-background font-medium overflow-hidden transition-transform hover:scale-[1.02]"
          >
            <span className="relative z-10">{heroContent.primaryCta}</span>
          </Link>
          <Link
            href="/#contact"
            className="px-8 py-3.5 text-xs tracking-[0.2em] uppercase border border-white/20 text-white hover:border-accent hover:text-accent transition-colors"
          >
            {heroContent.secondaryCta}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-accent/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
