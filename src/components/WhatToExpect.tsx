import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { whatToExpect } from "@/lib/content";

export function WhatToExpect() {
  return (
    <Section className="bg-white">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <Eyebrow>What to expect when we arrive</Eyebrow>
          <H2 className="mt-4">The small things that tell you we take this seriously.</H2>
          <Lead className="mt-5">
            Anyone can advertise same day service. What actually matters is what happens the minute we walk through your door.
          </Lead>
        </div>
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {whatToExpect.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl bg-brand-cream border border-brand-sand"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-navy text-brand-gold flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-[17px] text-brand-navy font-semibold leading-snug">
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-[14.5px] text-graphite leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
