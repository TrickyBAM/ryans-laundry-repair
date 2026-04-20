import Link from "next/link";
import Image from "next/image";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { ReviewStrip } from "@/components/ReviewStrip";
import { WhatToExpect } from "@/components/WhatToExpect";
import {
  owners,
  homepageServices,
  brandsServiced,
  brandsNotServiced,
  brandLogos,
} from "@/lib/content";

const heroBullets = [
  "Speed Queen, Maytag, Whirlpool, LG, GE, Bosch, and more",
  "Same day or next day service",
  "You talk to an owner, not a dispatcher",
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-gradient relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="retro-badge">
                <span className="dot" />
                Bay Area, family owned
              </div>
              <h1 className="font-display mt-5 text-[40px] sm:text-5xl lg:text-[64px] leading-[1.04] tracking-tight text-brand-navy font-semibold">
                When a machine goes down, your property takes the hit. We get it running before it shows.
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-graphite max-w-xl leading-relaxed">
                Family owned repair across the San Francisco Bay Area. One broken dryer or forty. We answer the same.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${owners[2].phoneRaw}`}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-brand-navy text-white font-semibold hover:bg-brand-blue transition-colors shadow-lg"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Call to schedule {owners[2].phone}</span>
                </a>
                <a
                  href="#pricing"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border-2 border-brand-navy/20 bg-white text-brand-navy font-semibold hover:border-brand-navy/60 transition-colors"
                >
                  See our prices
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M19 12l-7 7-7-7" />
                  </svg>
                </a>
              </div>
              <div className="mt-4 text-sm text-brand-navy/80">
                Licensed and insured. Family owned. Bay Area.
              </div>
              <div className="mt-2 text-sm text-muted">
                Prefer text or email?{" "}
                <Link href="/contact" className="text-brand-blue font-semibold hover:text-brand-navy underline decoration-brand-blue/40 underline-offset-4">
                  Send us the details here
                </Link>
                .
              </div>

              <ul className="mt-8 grid sm:grid-cols-3 gap-3 text-sm text-graphite">
                {heroBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <svg className="mt-0.5 text-brand-gold flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
                  <Image
                    src={owners[0].photo}
                    alt="Ryan Bain, Repair Technician and Owner"
                    fill
                    priority
                    sizes="(min-width: 1024px) 420px, 70vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                    <div className="text-white font-display text-lg sm:text-xl font-semibold">
                      {owners[0].name}
                    </div>
                    <div className="text-white/80 text-sm">{owners[0].role}</div>
                  </div>
                </div>
                <div className="absolute -bottom-5 -right-5 lg:-bottom-6 lg:-right-6 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-lg ring-1 ring-brand-navy/10">
                  <span className="w-2 h-2 rounded-full bg-brand-gold" />
                  <span className="text-xs font-semibold tracking-wide text-brand-navy">
                    Same day or next day service
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING, CONVERSION FOCUSED */}
      <Section id="pricing" className="bg-brand-cream grain">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <Eyebrow>Transparent pricing</Eyebrow>
            <H2 className="mt-4">Know the number before we ring the bell.</H2>
            <Lead className="mt-5">
              These are our published rates. No trip surcharges, no inflated parts. If we cannot save the machine, we tell you before you spend a dollar on a repair.
            </Lead>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homepageServices.map((s) => (
            <div key={s.title} className="card p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="font-display text-xl text-brand-navy font-semibold">
                  {s.title}
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display text-lg text-brand-navy font-semibold whitespace-nowrap">
                    {s.price}
                  </div>
                  {s.priceNote && (
                    <div className="text-[11px] uppercase tracking-wider text-muted">
                      {s.priceNote}
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-3 text-[15px] text-graphite leading-relaxed flex-1">
                {s.blurb}
              </p>
              <div className="mt-4 flex gap-2 text-xs">
                {s.audience === "residential" && (
                  <span className="px-2 py-1 rounded-full bg-brand-sky text-brand-navy font-medium">
                    Residential
                  </span>
                )}
                {s.audience === "commercial" && (
                  <span className="px-2 py-1 rounded-full bg-brand-sand text-brand-gold-dark font-medium">
                    Commercial
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* INLINE BOOK NOW */}
        <div className="mt-10 grid gap-4 md:grid-cols-5 items-stretch">
          <div className="md:col-span-3 card p-6 sm:p-7 bg-brand-navy text-white border-brand-navy flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-brand-gold font-semibold">
                Ready to book
              </div>
              <div className="mt-2 font-display text-xl sm:text-2xl font-semibold leading-tight">
                Call Taylor and we get you on the schedule.
              </div>
              <div className="mt-1 text-sm text-white/75">
                Monday through Saturday. An owner answers.
              </div>
            </div>
            <a
              href={`tel:${owners[2].phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white text-brand-navy font-semibold hover:bg-brand-cream transition-colors whitespace-nowrap"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {owners[2].phone}
            </a>
          </div>
          <Link
            href="/contact"
            className="md:col-span-2 card p-6 sm:p-7 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-brand-blue font-semibold">
                Prefer to type it
              </div>
              <div className="mt-2 font-display text-xl sm:text-2xl text-brand-navy font-semibold leading-tight">
                Send us the details and we will reply today.
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand-navy">
              Open the request form
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>

      </Section>

      {/* WHAT TO EXPECT */}
      <WhatToExpect />

      {/* BRANDS */}
      <Section className="bg-brand-cream grain">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Eyebrow>We know your machines</Eyebrow>
            <H2 className="mt-4">
              The brands that actually run Bay Area homes and businesses.
            </H2>
            <Lead className="mt-5">
              Residential and commercial, from the Whirlpool family to the Alliance family. We have spent our careers on these names, so diagnosis is quick and the right parts come on the truck.
            </Lead>
            <div className="mt-6 p-4 rounded-xl bg-white border border-line text-sm text-graphite">
              <strong className="text-brand-navy">What we do not service.</strong>{" "}
              {brandsNotServiced.join(", ")}. If that is what you have, we will tell you honestly and will not waste your time.
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {brandsServiced.map((b) => (
                <div
                  key={b}
                  className="aspect-[5/3] rounded-2xl bg-white border border-line flex items-center justify-center p-4 sm:p-5 hover:shadow-sm transition-shadow"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brandLogos[b]}
                    alt={`${b} logo`}
                    className="max-h-[70%] max-w-[85%] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
              <div className="aspect-[5/3] rounded-2xl bg-brand-navy text-white flex items-center justify-center p-4 text-center">
                <span className="font-display text-sm sm:text-base leading-tight">
                  Every name that matters. One family doing the work.
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* REVIEWS */}
      <ReviewStrip />

      {/* CLOSING CTA */}
      <section className="navy-gradient text-white relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 text-center relative">
          <div className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-gold">
            Today or tomorrow
          </div>
          <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            One call and we get your laundry working again.
          </h2>
          <p className="mt-5 text-white/80 max-w-xl mx-auto text-lg">
            We answer our own phones. Monday through Saturday. Tell us the machine and the problem. We will do the rest.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={`tel:${owners[2].phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-brand-navy font-semibold hover:bg-brand-cream transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Taylor to schedule {owners[2].phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold transition-colors"
            >
              Send us a note
            </Link>
          </div>
          <div className="mt-10 flex justify-center">
            <div className="flex w-24 h-24 rounded-full border-2 border-double border-brand-gold/70 items-center justify-center text-brand-gold -rotate-6">
              <div className="flex flex-col items-center gap-0.5 font-display text-center leading-tight">
                <div className="text-[9px] tracking-[0.2em] uppercase font-semibold">Family</div>
                <div className="text-lg font-bold text-white leading-none" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}>Owned</div>
                <div className="text-[9px] tracking-[0.18em] uppercase font-semibold">Bay Area</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Bullet() {
  return (
    <svg className="mt-1 text-brand-gold flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function GoldBullet() {
  return (
    <svg className="mt-1 text-brand-gold flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
