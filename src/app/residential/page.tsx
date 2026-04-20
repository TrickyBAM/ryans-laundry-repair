import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import {
  residentialServicePricing,
  residentialFaqs,
  residentialProcess,
  owners,
  brandsServiced,
  brandsNotServiced,
  brandLogos,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Residential washer and dryer repair in the Bay Area",
  description:
    "Flat $95 diagnostic. $245 washer and dryer repair labor plus parts. Same day or next day. Speed Queen, Maytag, Whirlpool, LG, GE, Bosch, and more.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: residentialFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ResidentialPage() {
  const scheduler = owners.find((o) => o.slug === "taylor")!;

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <section className="hero-gradient border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 lg:py-16">
          <nav className="text-sm text-muted mb-6 flex gap-2 items-center">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Residential</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <Eyebrow>For homeowners and renters</Eyebrow>
              <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-tight text-brand-navy">
                A broken washer or dryer, fixed by the same family every time.
              </h1>
              <p className="mt-6 text-lg text-graphite max-w-2xl leading-relaxed">
                Transparent pricing before we start. Honest answers if the machine is not worth saving. Same day or next day service across the San Francisco Bay Area.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={`tel:${scheduler.phoneRaw}`}
                className="inline-flex w-full lg:w-auto items-center justify-center gap-2 px-6 py-4 rounded-full bg-brand-navy text-white font-semibold hover:bg-brand-blue transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call to schedule {scheduler.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Pricing</Eyebrow>
          <H2 className="mt-4">No surprises. The numbers are the numbers.</H2>
          <Lead className="mt-5">
            If the repair needs a part over $100, we collect for the part up front. Everything else you pay on completion.
          </Lead>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {residentialServicePricing.map((s) => (
            <div key={s.title} className="card p-7 flex flex-col">
              <div className="font-display text-xl text-brand-navy font-semibold">{s.title}</div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-3xl text-brand-navy font-semibold">{s.price}</span>
                {s.priceNote && <span className="text-sm text-muted">{s.priceNote}</span>}
              </div>
              <p className="mt-4 text-[15px] text-graphite leading-relaxed flex-1">{s.blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PROCESS */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <H2 className="mt-4">Four steps, start to finish.</H2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {residentialProcess.map((step) => (
            <div key={step.step} className="relative">
              <div className="font-display text-5xl text-brand-gold/80 font-semibold leading-none">
                {step.step}
              </div>
              <div className="mt-4 font-display text-xl text-brand-navy font-semibold leading-tight">
                {step.title}
              </div>
              <p className="mt-2 text-[15px] text-graphite leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* VENT SAFETY CALLOUT */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Eyebrow>A word on vent cleaning</Eyebrow>
            <H2 className="mt-4">Clogged dryer vents start fires.</H2>
            <Lead className="mt-5">
              Thousands of house fires every year begin with lint buildup in a dryer vent. If your clothes are taking two cycles to dry, or the dryer is running hot on the outside, call us. We clear the full run from the back of the dryer out to the vent hood.
            </Lead>
            <div className="mt-6 inline-flex items-baseline gap-1.5 p-4 rounded-xl bg-brand-cream border border-brand-sand">
              <span className="font-display text-2xl text-brand-navy font-semibold">$189</span>
              <span className="text-sm text-graphite">per machine, includes full run and hood.</span>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="card p-6 bg-brand-navy text-white border-brand-navy">
              <div className="text-xs uppercase tracking-widest text-brand-gold font-semibold">
                Signs your vent needs it
              </div>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
                <li className="flex gap-2"><Tick /> Clothes take two cycles to fully dry.</li>
                <li className="flex gap-2"><Tick /> The dryer shell gets hot during a cycle.</li>
                <li className="flex gap-2"><Tick /> The laundry room smells warm or dusty.</li>
                <li className="flex gap-2"><Tick /> You have not cleaned the vent in over a year.</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* BRANDS */}
      <Section className="bg-brand-cream grain">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Eyebrow>The brands we cover</Eyebrow>
            <H2 className="mt-4">A short list. Deep experience.</H2>
            <Lead className="mt-5">
              We do one thing and we do it well. If your machine is one of ours, we can usually tell you what is wrong before we even open the back panel.
            </Lead>
            <p className="mt-4 text-sm text-graphite">
              We do not service {brandsNotServiced.join(", ")}. If that is what you have, we will tell you upfront.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {brandsServiced.map((b) => (
              <div
                key={b}
                className="aspect-[5/3] rounded-2xl bg-white border border-line flex items-center justify-center p-4 hover:shadow-sm transition-shadow"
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
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Before you call</Eyebrow>
          <H2 className="mt-4">Common questions.</H2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {residentialFaqs.map((f) => (
            <details
              key={f.q}
              className="group card p-6 open:shadow-md transition-shadow"
            >
              <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                <span className="font-display text-lg text-brand-navy font-semibold leading-snug">
                  {f.q}
                </span>
                <svg
                  className="mt-1 text-brand-blue transition-transform group-open:rotate-45 flex-shrink-0"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </summary>
              <p className="mt-3 text-[15px] text-graphite leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="navy-gradient text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Ready when you are.
          </h2>
          <p className="mt-4 text-white/80 max-w-xl mx-auto text-lg">
            Call, text, or email. An owner answers. We will book you for same day or next day.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={`tel:${scheduler.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-brand-navy font-semibold hover:bg-brand-cream transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call {scheduler.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold transition-colors"
            >
              Request a time online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Tick() {
  return (
    <svg className="mt-1 text-brand-gold flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
