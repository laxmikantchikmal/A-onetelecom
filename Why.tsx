"use client";

import { values } from "@/lib/config";

export function Why() {
  return (
    <section
      id="why"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8 border-t border-border"
      aria-labelledby="why-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
            Why ONE Telecom
          </span>
          <h2
            id="why-heading"
            className="mt-3 text-3xl md:text-5xl font-light text-white"
          >
            Infrastructure that earns trust
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            We design networks that remain stable when conditions change —
            because reliability is not a feature, it is the foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, i) => (
            <div key={value.id} className="relative">
              <div className="text-accent/30 text-4xl font-light font-mono mb-4">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg text-white font-medium">{value.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
