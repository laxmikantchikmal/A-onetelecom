"use client";

import { siteConfig } from "@/lib/config";

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8"
      aria-labelledby="about-heading"
    >
      <div className="max-w-4xl mx-auto">
        <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
          About
        </span>
        <h2
          id="about-heading"
          className="mt-3 text-3xl md:text-5xl font-light text-white"
        >
          {siteConfig.name}
        </h2>
        <div className="mt-10 space-y-6 text-muted leading-relaxed text-base md:text-lg">
          <p>
            ONE Telecom builds and operates modern telecommunications
            infrastructure focused on speed, reliability, and long-term
            technical excellence.
          </p>
          <p>
            We combine fiber-first architecture, intelligent networking, and a
            customer experience designed for clarity. Our systems are engineered
            for the demands of today and the possibilities of tomorrow.
          </p>
          <p>
            From enterprise connectivity to high-performance internet services,
            every connection is treated as critical infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
