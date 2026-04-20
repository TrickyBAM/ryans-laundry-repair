import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import {
  managedLaundryPrograms,
  managedLaundryIncluded,
  managedLaundryProcess,
  managedLaundryFaqs,
  industriesServed,
  owners,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Managed Laundry",
  description:
    "Managed laundry for Bay Area properties. We install the machines, service them, and replace them. Revenue share or flat monthly. No upfront cost.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: managedLaundryFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ManagedLaundryPage() {
  const ashley = owners.find((o) => o.slug === "ashley")!;
  const industries = [
    "Multi family housing",
    "Property management",
    "Hotels and motels",
    "Student housing",
    "Senior living",
    "Gyms and fitness",
  ].filter((i) => industriesServed.includes(i) || true);

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* HERO */}
      <section className="hero-gradient border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 lg:py-16">
          <nav className="text-sm text-muted mb-6 flex gap-2 items-center">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Managed Laundry</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <Eyebrow>Managed Laundry</Eyebrow>
              <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-tight text-brand-navy">
                Managed laundry for Bay Area properties.
              </h1>
              <p className="mt-6 text-lg text-graphite max-w-2xl leading-relaxed">
                We install the machines, we service them, and we take the operational headache off your desk. Zero capital out of your pocket.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
              <a
                href={`tel:${ashley.phoneRaw}`}
                className="inline-flex w-full lg:w-auto items-center justify-center gap-2 px-6 py-4 rounded-full bg-brand-navy text-white font-semibold hover:bg-brand-blue transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Ashley {ashley.phone}
              </a>
              <a
                href="#proposal"
                className="text-sm font-semibold text-brand-blue hover:text-brand-navy underline decoration-brand-blue/40 underline-offset-4"
              >
                Or request a proposal
              </a>
            </div>
          </div>
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-gold/40 text-brand-navy">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            <span className="text-sm font-semibold">
              No upfront cost. Installation and service included.
            </span>
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Who this is for</Eyebrow>
          <H2 className="mt-4">Property managers and operators who want the laundry room running itself.</H2>
          <Lead className="mt-5">
            Managed laundry fits properties where the laundry room is an amenity, not the point of the business. We take the work off your desk.
          </Lead>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i} className="card p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-sky text-brand-navy flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                </svg>
              </div>
              <span className="font-medium text-brand-navy">{i}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* TWO PROGRAMS */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>Two ways to work with us</Eyebrow>
          <H2 className="mt-4">Pick the path that matches your property.</H2>
          <Lead className="mt-5">
            Both programs include the machines, the installation, the service, and the replacements. The only real decision is how you want the revenue to flow.
          </Lead>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {managedLaundryPrograms.map((p, i) => {
            const accent = p.id === "revenue-share";
            return (
              <div
                key={p.id}
                className={`relative flex flex-col p-7 sm:p-8 rounded-2xl ${
                  accent
                    ? "bg-brand-navy text-white border-2 border-brand-gold shadow-xl"
                    : "bg-white border border-line"
                }`}
              >
                <div className={`text-xs uppercase tracking-[0.18em] font-semibold ${accent ? "text-brand-gold" : "text-brand-blue"}`}>
                  Option {i + 1}
                </div>
                <div className={`mt-2 font-display text-2xl sm:text-3xl font-semibold leading-tight ${accent ? "text-white" : "text-brand-navy"}`}>
                  {p.name}
                </div>
                <div className={`mt-3 text-[15px] font-semibold leading-snug ${accent ? "text-brand-gold" : "text-brand-blue"}`}>
                  {p.subtitle}
                </div>
                <p className={`mt-4 text-[15px] leading-relaxed ${accent ? "text-white/85" : "text-graphite"}`}>
                  {p.intro}
                </p>
                <p className={`mt-3 text-[14px] italic leading-relaxed ${accent ? "text-white/75" : "text-muted"}`}>
                  {p.rightFor}
                </p>
                <ul className={`mt-5 space-y-2.5 text-[15px] leading-relaxed ${accent ? "text-white/90" : "text-graphite"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <svg className={`mt-1 flex-shrink-0 ${accent ? "text-brand-gold" : "text-brand-blue"}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-auto pt-6 border-t ${accent ? "border-white/10" : "border-line"}`}>
                  <Link
                    href="/contact"
                    className={`inline-flex w-full items-center justify-center gap-1.5 px-5 py-3 rounded-full font-semibold transition-colors ${
                      accent
                        ? "bg-brand-gold text-white hover:bg-brand-gold-dark"
                        : "bg-brand-navy text-white hover:bg-brand-blue"
                    }`}
                  >
                    Ask Ashley which fits your property
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-sm text-graphite text-center max-w-2xl mx-auto leading-relaxed">
          Not sure which to pick? Ryan walks the property, looks at your traffic, and tells you straight. We have run properties under both programs and neither one is universally better.
        </p>
      </Section>

      {/* WHAT BOTH INCLUDE */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Eyebrow>What both programs include</Eyebrow>
            <H2 className="mt-4">The common ground.</H2>
            <Lead className="mt-5">
              Whichever path you pick, the laundry room is our problem for the life of the agreement. You get new equipment, scheduled service, and one owner as your point of contact.
            </Lead>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {managedLaundryIncluded.map((item) => (
                <li key={item} className="flex gap-3 p-4 rounded-xl bg-brand-cream border border-line">
                  <div className="w-8 h-8 rounded-lg bg-brand-navy text-brand-gold flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-[15px] text-graphite leading-snug mt-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <H2 className="mt-4">Four steps from phone call to first load.</H2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {managedLaundryProcess.map((s) => (
            <div key={s.step} className="relative">
              <div className="font-display text-5xl text-brand-gold/80 font-semibold leading-none">
                {s.step}
              </div>
              <div className="mt-4 font-display text-xl text-brand-navy font-semibold leading-tight">
                {s.title}
              </div>
              <p className="mt-2 text-[15px] text-graphite leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TRUST STRIP */}
      <Section className="bg-white">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              t: "One point of contact",
              b: "Ashley handles commercial accounts. She writes the proposal, runs the relationship, and is your one point of contact. Ryan handles the technical walkthrough and installation.",
            },
            {
              t: "Licensed and insured",
              b: "Current business license and general liability insurance. Certificate of Insurance available on request.",
            },
            {
              t: "Written service history",
              b: "Every visit generates a written summary attached to your account. Your accounts team sees the work, not a line item.",
            },
          ].map((c) => (
            <div key={c.t} className="card p-6">
              <div className="font-display text-lg text-brand-navy font-semibold">{c.t}</div>
              <p className="mt-2 text-[14.5px] text-graphite leading-relaxed">{c.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>Property manager questions</Eyebrow>
          <H2 className="mt-4">Before you sign.</H2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {managedLaundryFaqs.map((f) => (
            <details key={f.q} className="group card p-6 open:shadow-md transition-shadow">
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

      {/* CLOSING CTA */}
      <section id="proposal" className="navy-gradient text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Talk to Ashley.
          </h2>
          <p className="mt-4 text-white/80 max-w-xl mx-auto text-lg">
            She sends the proposal and runs the account. Ryan handles the walkthrough and the install. One phone call gets both of us moving.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={`tel:${ashley.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-brand-gold text-white font-semibold hover:bg-brand-gold-dark transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Ashley {ashley.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold transition-colors"
            >
              Request a written proposal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
