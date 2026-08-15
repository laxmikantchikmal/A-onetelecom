"use client";

import { services } from "@/lib/config";
import Link from "next/link";

export function Services() {
  return (
    <section
      id="solutions"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8"
      aria-labelledby="solutions-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-20">
          <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
            Solutions
          </span>
          <h2
            id="solutions-heading"
            className="mt-3 text-3xl md:text-5xl font-light text-white"
          >
            Connectivity designed for every scale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service) => (
            <article
              key={service.id}
              className="group bg-surface p-8 md:p-10 hover:bg-surface-elevated transition-colors duration-300"
            >
              <span className="text-accent/50 text-xs font-mono tracking-widest">
                {service.number}
              </span>
              <h3 className="mt-4 text-lg md:text-xl font-medium text-white group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {service.description}
              </p>
              <Link
                href={`/#contact`}
                className="inline-flex items-center mt-6 text-xs tracking-widest uppercase text-accent/80 hover:text-accent transition-colors"
              >
                Learn More
                <span className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
