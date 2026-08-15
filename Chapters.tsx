"use client";

import { chapters } from "@/lib/config";
import Link from "next/link";

export function Chapters() {
  return (
    <div className="relative z-10">
      {chapters.map((chapter, index) => (
        <section
          key={chapter.id}
          id={chapter.id}
          className="min-h-[80vh] md:min-h-screen flex items-center justify-center px-5 md:px-8"
          data-chapter={chapter.number}
        >
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
              Chapter {chapter.number}
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-light tracking-wide text-white">
              {chapter.title}
            </h2>
            <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">
              {chapter.message}
            </p>
            {"cta" in chapter && chapter.cta && (
              <Link
                href="/#contact"
                className="inline-block mt-10 px-8 py-3.5 text-xs tracking-[0.2em] uppercase bg-accent text-background hover:scale-[1.02] transition-transform"
              >
                {chapter.cta}
              </Link>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
