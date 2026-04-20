"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { business, owners } from "@/lib/content";

const nav = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/managed-laundry", label: "Managed Laundry" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scheduler = owners.find((o) => o.slug === "taylor")!;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 focus-ring" aria-label={business.name}>
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 overflow-hidden rounded-full">
            <Image
              src="/brand/rlr-logo.jpg"
              alt=""
              fill
              sizes="44px"
              priority
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[17px] sm:text-lg text-brand-navy font-semibold">
              Ryan&apos;s Laundry Repair
            </div>
            <div className="hidden sm:block text-[11px] tracking-wide uppercase text-muted">
              Family run. Bay Area.
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-graphite">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-brand-navy focus-ring transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${scheduler.phoneRaw}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navy text-white text-sm font-semibold hover:bg-brand-blue transition-colors focus-ring"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            {scheduler.phone}
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2 focus-ring rounded-lg"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-white">
          <nav className="px-5 py-4 flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-graphite hover:text-brand-navy border-b border-line/60 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${scheduler.phoneRaw}`}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-navy text-white text-base font-semibold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Call {scheduler.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
