import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import {
  pmaTiers,
  industriesServed,
  commercialFaqs,
  commercialOneOffPricing,
  businessHoursBlocks,
  responseTimeGuarantees,
  owners,
  brandsServiced,
} from "@/lib/content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: commercialFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  title: "Commercial laundry service and preventative maintenance in the Bay Area",
  description:
    "Preventative maintenance agreements for laundromats, hotels, multi family housing, and property management. Bronze $195, Silver $395, Gold $795 per machine per year.",
};

export default function CommercialPage() {
  const ashley = owners.find((o) => o.slug === "ashley")!;
  const commercialServices = [
    {
      title: "Preventative maintenance",
      body: "Scheduled visits, lint and vent inspection, moving parts lubrication, belts, bearings, and seals checked on every stop.",
    },
    {
      title: "Unplanned repair",
      body: "Faster response windows for PMA clients. Silver is 48 hours. Gold is 24 business hours with priority queue.",
    },
    {
      title: "Vent cleaning at scale",
      body: "Scheduled dryer vent cleaning for safety and dryer efficiency. Reduces cycle times and fire risk across the fleet.",
    },
    {
      title: "Digital payment installation",
      body: "Convert coin only machines to card, mobile, and contactless. Install, test, and train your staff.",
    },
    {
      title: "Coin collection",
      body: "Scheduled pickup with reconciled reports. We make the route predictable and the numbers clean.",
    },
    {
      title: "New machine installs",
      body: "We handle the uncrating, placement, plumbing and gas connection, and start up programming.",
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <section className="hero-gradient border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 lg:py-16">
          <nav className="text-sm text-muted mb-6 flex gap-2 items-center">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Commercial</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <Eyebrow>For operators and managers</Eyebrow>
              <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-tight text-brand-navy">
                Keep your machines earning. We keep them running.
              </h1>
              <p className="mt-6 text-lg text-graphite max-w-2xl leading-relaxed">
                Laundromats, hotels, property managers, gyms, and senior living. Transparent preventative maintenance plans, flexible invoicing, and one owner as your point of contact.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#pma"
                className="inline-flex w-full lg:w-auto items-center justify-center gap-2 px-6 py-4 rounded-full bg-brand-navy text-white font-semibold hover:bg-brand-blue transition-colors"
              >
                See PMA pricing
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Who we serve</Eyebrow>
          <H2 className="mt-4">Commercial buyers we work with.</H2>
          <Lead className="mt-5">
            One broken dryer or forty. The work scales, the attention does not change.
          </Lead>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industriesServed.map((i) => (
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

      {/* PMA TIERS */}
      <Section id="pma" className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>Preventative maintenance agreements</Eyebrow>
          <H2 className="mt-4">Pick the plan that matches your fleet.</H2>
          <Lead className="mt-5">
            Four tiers priced for the size of your fleet. Starter is flat priced for small fleets. Bronze, Silver, and Gold are per machine. Silver is where most multi site operators land.
          </Lead>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pmaTiers.map((t) => {
            const isPopular = t.popular;
            const isEntry = t.entry;
            const cardBase = "relative flex flex-col p-7 rounded-2xl";
            const cardClass = isPopular
              ? "bg-brand-navy text-white border-2 border-brand-gold shadow-xl lg:-translate-y-2"
              : isEntry
              ? "bg-brand-cream border border-brand-sand/80"
              : "bg-white border border-line";
            const nameColor = isPopular
              ? "text-brand-gold"
              : isEntry
              ? "text-brand-gold-dark"
              : "text-brand-navy";
            const priceColor = isPopular ? "text-white" : "text-brand-navy";
            const periodColor = isPopular ? "text-white/70" : "text-muted";
            const featuresColor = isPopular ? "text-white/90" : "text-graphite";
            const checkColor = isPopular
              ? "text-brand-gold"
              : isEntry
              ? "text-brand-gold-dark"
              : "text-brand-blue";
            const borderDivider = isPopular ? "border-white/10" : "border-line";
            const ctaClass = isPopular
              ? "bg-brand-gold text-white hover:bg-brand-gold-dark"
              : isEntry
              ? "bg-brand-gold-dark text-white hover:bg-brand-gold"
              : "bg-brand-navy text-white hover:bg-brand-blue";
            return (
              <div key={t.name} className={`${cardBase} ${cardClass}`}>
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-gold text-white text-[11px] uppercase tracking-widest font-bold whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                {t.label && !isPopular && (
                  <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-brand-gold-dark mb-2">
                    {t.label}
                  </div>
                )}
                <div className={`font-display text-2xl font-semibold ${nameColor}`}>
                  {t.name}
                </div>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className={`font-display text-4xl font-semibold ${priceColor}`}>
                    {t.price}
                  </span>
                  <span className={`text-sm ${periodColor}`}>{t.period}</span>
                </div>
                {t.subtitle && (
                  <div className={`mt-1.5 text-[13px] font-semibold ${isEntry ? "text-brand-gold-dark" : isPopular ? "text-brand-gold" : "text-brand-blue"}`}>
                    {t.subtitle}
                  </div>
                )}
                {t.subtext && (
                  <p className={`mt-3 text-[13px] leading-relaxed ${isPopular ? "text-white/75" : "text-muted"}`}>
                    {t.subtext}
                  </p>
                )}
                <ul className={`mt-5 space-y-3 text-[15px] leading-relaxed ${featuresColor}`}>
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <svg className={`mt-1 flex-shrink-0 ${checkColor}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-auto pt-6 border-t ${borderDivider}`}>
                  <Link
                    href="/contact"
                    className={`inline-flex w-full items-center justify-center gap-1.5 px-5 py-3 rounded-full font-semibold transition-colors ${ctaClass}`}
                  >
                    Request a quote
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-sm text-graphite text-center max-w-3xl mx-auto leading-relaxed">
          Not sure which fits? Starter is best for single location small fleets under 5 machines. Bronze works for larger fleets that just want annual service. Silver is where most hotels, laundromats, and property managers land. Gold is for operators who need monthly visits and fastest response. Call Ashley and she will match you to the right tier.
        </p>
      </Section>

      {/* ONE-OFF PRICING */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Not on a plan yet</Eyebrow>
          <H2 className="mt-4">One off commercial pricing.</H2>
          <Lead className="mt-5">
            For commercial sites without a PMA, these are the published rates. Moving to Silver or Gold gets you labor discounts that pay the plan back fast.
          </Lead>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {commercialOneOffPricing.map((s) => (
            <div key={s.title} className="card p-6 flex flex-col">
              <div className="font-display text-lg text-brand-navy font-semibold leading-tight">
                {s.title}
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-3xl text-brand-navy font-semibold">{s.price}</span>
                {s.priceNote && <span className="text-sm text-muted">{s.priceNote}</span>}
              </div>
              <p className="mt-3 text-sm text-graphite leading-relaxed flex-1">{s.blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* BUSINESS HOURS */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>When we work, when it costs extra</Eyebrow>
          <H2 className="mt-4">Our business hours.</H2>
          <Lead className="mt-5">
            Straight answers on when you are paying the standard rate, when you are paying the after hours rate, and how fast we show up.
          </Lead>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {businessHoursBlocks.map((b) => (
            <div key={b.title} className="card p-7">
              <div className="font-display text-xl text-brand-navy font-semibold leading-snug">
                {b.title}
              </div>
              <p className="mt-3 text-[15px] text-graphite leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 card p-7 bg-brand-navy text-white border-brand-navy">
          <div className="font-display text-xl text-brand-gold font-semibold">
            Response time guarantees
          </div>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            {responseTimeGuarantees.map((r) => (
              <div key={r.label}>
                <dt className="text-[11px] uppercase tracking-widest text-brand-gold font-semibold">
                  {r.label}
                </dt>
                <dd className="mt-1.5 text-[14.5px] text-white/90 leading-relaxed">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* SERVICES */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>What we do for operators</Eyebrow>
          <H2 className="mt-4">Full stack laundry service.</H2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {commercialServices.map((s) => (
            <div key={s.title} className="card p-6">
              <div className="font-display text-xl text-brand-navy font-semibold">{s.title}</div>
              <p className="mt-3 text-[15px] text-graphite leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TRUST */}
      <Section className="bg-brand-navy text-white">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-gold">
              Trust signals
            </div>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-[40px] font-semibold leading-tight">
              Ready for the paperwork your property asks for.
            </h2>
            <p className="mt-5 text-white/80 text-lg max-w-lg leading-relaxed">
              We have built Ryan&apos;s Laundry Repair to stand up to the requirements commercial properties actually ask about.
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {[
              { t: "One point of contact", b: "Ashley runs operations. She is the person your facilities lead emails or calls. No account manager rotation, no ticket queue." },
              { t: "Digital service history", b: "Every visit gets a written summary attached to the invoice. Your accounts payable team sees the work, not a line item." },
              { t: "Brand focus", b: `We service ${brandsServiced.join(", ")}. The narrow focus is why diagnosis is quick and the right parts are on the truck.` },
              { t: "Flexible billing", b: "Ashley walks new commercial accounts through invoicing options. Tell her how your AP process works and we meet you there." },
              { t: "Licensed and insured, COI available", b: "Current business license and general liability insurance. Certificate of Insurance available by email request for any property manager or corporate account that requires one." },
            ].map((item) => (
              <div key={item.t} className="p-5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-display text-lg font-semibold text-brand-gold">{item.t}</div>
                <p className="mt-2 text-white/80 text-sm leading-relaxed">{item.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PUBLISHED PRICING TRUST BLOCK */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-10 rounded-2xl bg-brand-cream border-2 border-brand-gold/60 overflow-hidden">
            <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-brand-gold text-white text-[11px] uppercase tracking-widest font-bold whitespace-nowrap">
              Why this page is different
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-brand-navy font-semibold leading-tight">
              Published pricing. No phone tag.
            </h3>
            <p className="mt-4 text-[16.5px] text-graphite leading-relaxed">
              Every other commercial laundry service company in California requires a phone call to get a price. We publish our rates on this page. You know what it costs before you book. No mystery quotes, no haggling, no waiting three days for a callback with a number you cannot compare to anything.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Common commercial questions</Eyebrow>
          <H2 className="mt-4">What operators ask us first.</H2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {commercialFaqs.map((f) => (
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

      {/* CTA */}
      <section className="navy-gradient text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Let us write you a quote.
          </h2>
          <p className="mt-4 text-white/80 max-w-xl mx-auto text-lg">
            Tell us the fleet. We will come back with a plan that fits your machines, your locations, and your billing process.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-brand-gold text-white font-semibold hover:bg-brand-gold-dark transition-colors"
            >
              Request a commercial quote
            </Link>
            <a
              href={`tel:${ashley.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold transition-colors"
            >
              Call Ashley {ashley.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
