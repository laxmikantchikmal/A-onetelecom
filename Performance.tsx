"use client";

import { statistics } from "@/lib/config";

export function Performance() {
  return (
    <section
      id="network"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8"
      aria-labelledby="performance-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
            Performance
          </span>
          <h2
            id="performance-heading"
            className="mt-3 text-3xl md:text-5xl font-light text-white"
          >
            Built for continuous operation
          </h2>
          <p className="mt-4 text-sm text-muted max-w-xl mx-auto">
            Metrics below are placeholders and should be replaced with verified
            operational data.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {statistics.map((stat) => (
            <div
              key={stat.id}
              className="bg-surface p-8 md:p-10 text-center"
            >
              <div className="text-2xl md:text-3xl lg:text-4xl font-light text-accent tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-xs tracking-widest uppercase text-muted">
                {stat.label}
              </div>
              {stat.isPlaceholder && (
                <span className="sr-only">Placeholder metric</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
