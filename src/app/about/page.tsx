import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { owners, business } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Ryan's Laundry Repair",
  description:
    "Three owners, one family. Ryan Bain, Ashley Guaraldi Bain, and Taylor Pitner run a family owned laundry repair business serving the San Francisco Bay Area.",
};

const values = [
  {
    title: "You talk to an owner",
    body: "No dispatchers, no call centers. Every number on this site rings directly to one of us.",
  },
  {
    title: "Honest pricing",
    body: "Our numbers are published. Diagnostic is flat. Repair is flat plus parts. If a machine is not worth saving we tell you.",
  },
  {
    title: "Southern hospitality, Bay Area service",
    body: "Ryan moved west for Ashley. The manners came with. The work is built on actually caring how the visit went.",
  },
  {
    title: "A short list of brands, deep",
    body: "We do not pretend to service everything. We stay on the names we know, so diagnosis is quick and the right parts are already on the truck.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-gradient border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 lg:py-16">
          <nav className="text-sm text-muted mb-6 flex gap-2 items-center">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">About</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Eyebrow>The family behind the work</Eyebrow>
              <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-tight text-brand-navy">
                A small family business doing one thing well.
              </h1>
              <p className="mt-6 text-lg text-graphite max-w-2xl leading-relaxed">
                Ryan Bain came west from Georgia to marry Ashley. Her brother Taylor joined them from a long career behind the wheel. Together the three of them run Ryan&apos;s Laundry Repair, a family owned shop serving the San Francisco Bay Area.
              </p>
              <p className="mt-4 text-lg text-graphite max-w-2xl leading-relaxed">
                We built this business because our customers kept asking us to. A broken washer is a real interruption. We take it seriously, we show up quickly, and we charge honestly.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-3">
                {owners.map((o, i) => (
                  <div
                    key={o.slug}
                    className={`relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-black/5 ${
                      i === 1 ? "translate-y-6 sm:translate-y-10" : ""
                    }`}
                  >
                    <Image
                      src={o.photo}
                      alt={o.name}
                      fill
                      sizes="(min-width: 1024px) 140px, 30vw"
                      style={{ objectFit: "cover", objectPosition: o.objectPosition ?? "center" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OWNER PROFILES */}
      <Section className="bg-white">
        <div className="max-w-2xl">
          <Eyebrow>Meet the owners</Eyebrow>
          <H2 className="mt-4">Three people. One phone tree that goes nowhere.</H2>
          <Lead className="mt-5">
            We split the work the way a family splits dinner. Ryan fixes, Ashley organizes, Taylor schedules. If you reach any of us, we will get you to the right one in minutes.
          </Lead>
        </div>
        <div className="mt-14 space-y-16 lg:space-y-24">
          {owners.map((o, i) => (
            <div
              key={o.slug}
              className={`grid gap-8 lg:gap-12 lg:grid-cols-12 items-center ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-5">
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-black/5"
                  style={{ boxShadow: "0 1px 2px rgba(11, 37, 69, 0.04), 0 20px 60px rgba(11, 37, 69, 0.10)" }}
                >
                  <Image
                    src={o.photo}
                    alt={`${o.name}, ${o.role}`}
                    fill
                    sizes="(min-width: 1024px) 500px, 90vw"
                    style={{ objectFit: "cover", objectPosition: o.objectPosition ?? "center" }}
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-blue">
                  {o.role}
                </div>
                <h3 className="font-display mt-3 text-3xl sm:text-4xl text-brand-navy font-semibold leading-tight">
                  {o.name}
                </h3>
                <p className="mt-5 text-lg text-graphite leading-relaxed">{o.bio}</p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-muted font-semibold">
                      Handles
                    </dt>
                    <dd className="mt-1 text-graphite">{o.handles}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-muted font-semibold">
                      Hours
                    </dt>
                    <dd className="mt-1 text-graphite">{o.hours}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-muted font-semibold">
                      Preferred contact
                    </dt>
                    <dd className="mt-1 text-graphite">{o.preferred}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-widest text-muted font-semibold">
                      Direct line
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${o.phoneRaw}`}
                        className="text-brand-navy hover:text-brand-blue font-semibold"
                      >
                        {o.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* VALUES */}
      <Section className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>What we believe</Eyebrow>
          <H2 className="mt-4">How we run this thing.</H2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="card p-7">
              <div className="font-display text-xl text-brand-navy font-semibold">
                {v.title}
              </div>
              <p className="mt-3 text-[15px] text-graphite leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICE AREA */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Eyebrow>Where we work</Eyebrow>
            <H2 className="mt-4">{business.serviceArea}.</H2>
            <Lead className="mt-5">
              We cover the San Francisco Peninsula, South Bay, East Bay, and parts of the North Bay. If you are unsure whether you are in range, just call. We will tell you honestly.
            </Lead>
          </div>
          <div className="lg:col-span-7">
            <div className="card p-6 bg-brand-cream border-brand-sand">
              <div className="text-xs uppercase tracking-widest text-brand-blue font-semibold">
                Cities we commonly serve
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "San Francisco",
                  "San Mateo",
                  "Redwood City",
                  "Palo Alto",
                  "Mountain View",
                  "San Jose",
                  "Fremont",
                  "Hayward",
                  "Oakland",
                  "Berkeley",
                  "Daly City",
                  "South San Francisco",
                ].map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-full bg-white border border-line text-sm text-graphite"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted">
                List reflects common service area. Travel beyond this range is available. Ask when you call.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="navy-gradient text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Talk to the family.
          </h2>
          <p className="mt-4 text-white/80 max-w-xl mx-auto text-lg">
            Whichever number rings through, you will be talking to an owner.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-brand-navy font-semibold hover:bg-brand-cream transition-colors"
            >
              All the ways to reach us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
