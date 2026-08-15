"use client";

import { techLayers } from "@/lib/config";

export function Technology() {
  return (
    <section
      id="technology"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8 border-t border-border"
      aria-labelledby="tech-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
            Technology
          </span>
          <h2
            id="tech-heading"
            className="mt-3 text-3xl md:text-5xl font-light text-white"
          >
            Inside the network
          </h2>
          <p className="mt-5 text-muted max-w-xl mx-auto">
            Data travels through carefully engineered layers — from the user
            edge to global backbone.
          </p>
        </div>

        <div className="flex flex-col items-center gap-0">
          {techLayers.map((layer, i) => (
            <div key={layer.id} className="flex flex-col items-center w-full">
              <div className="w-full max-w-md border border-border bg-surface/80 backdrop-blur px-6 py-4 text-center">
                <span className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/90">
                  {layer.label}
                </span>
              </div>
              {i < techLayers.length - 1 && (
                <div className="h-8 w-px bg-gradient-to-b from-accent/50 to-accent/10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
