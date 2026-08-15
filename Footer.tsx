import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/config";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border py-12 md:py-16 px-5 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="text-sm tracking-[0.25em] text-white">ONE TELECOM</p>
          <p className="mt-2 text-xs text-muted max-w-xs">
            {siteConfig.description}
          </p>
        </div>

        <nav className="flex flex-wrap gap-6" aria-label="Footer">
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
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-muted tracking-wide">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p className="text-muted/60">
          Connectivity · Infrastructure · Technology
        </p>
      </div>
    </footer>
  );
}
