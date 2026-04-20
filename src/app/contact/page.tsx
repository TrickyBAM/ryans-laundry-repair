import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, H2, Lead } from "@/components/Section";
import { owners, business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Ryan's Laundry Repair",
  description:
    "Call, text, or email Ryan's Laundry Repair. Three owners, one family. Monday through Saturday. We answer our own phones.",
};

export default function ContactPage() {
  const residentialMailto = `mailto:${business.email}?subject=${encodeURIComponent(
    "Residential repair request"
  )}&body=${encodeURIComponent(
    "Name:\nAddress or city:\nBest phone:\nMachine brand and model:\nWhat the machine is doing (or not doing):\nBest time to come out:\n"
  )}`;

  const commercialMailto = `mailto:${business.email}?subject=${encodeURIComponent(
    "Commercial quote request"
  )}&body=${encodeURIComponent(
    "Company:\nContact name and title:\nBest phone and email:\nProperty or site address:\nType of property (laundromat, hotel, multi family, other):\nNumber of washers:\nNumber of dryers:\nMachine brands on site:\nPlan you are interested in (Bronze, Silver, Gold, or unsure):\nAnything specific you want us to know:\n"
  )}`;

  return (
    <>
      <section className="hero-gradient border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14">
          <nav className="text-sm text-muted mb-6 flex gap-2 items-center">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <span className="text-brand-navy">Contact</span>
          </nav>
          <div className="max-w-3xl">
            <Eyebrow>Talk to an owner</Eyebrow>
            <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-tight text-brand-navy">
              We answer our own phones.
            </h1>
            <p className="mt-5 text-lg text-graphite max-w-2xl leading-relaxed">
              Pick the person who handles the thing you need. Any of us will also route you if you are not sure.
            </p>
          </div>
        </div>
      </section>

      {/* OWNER CONTACT CARDS */}
      <Section className="bg-white">
        <div className="grid gap-6 lg:grid-cols-3">
          {owners.map((o) => (
            <div key={o.slug} className="card p-7 flex flex-col">
              <div className="text-xs uppercase tracking-widest text-brand-blue font-semibold">
                {o.role}
              </div>
              <div className="mt-2 font-display text-2xl text-brand-navy font-semibold">
                {o.name}
              </div>
              <div className="mt-3 text-sm text-graphite">
                <span className="font-semibold text-brand-navy">Handles.</span> {o.handles}
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`tel:${o.phoneRaw}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-sky text-brand-navy flex items-center justify-center flex-shrink-0 group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-navy">{o.phone}</div>
                    <div className="text-xs text-muted">{o.preferred}</div>
                  </div>
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-sand text-brand-gold-dark flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-navy text-[13px]">
                      {business.email}
                    </div>
                    <div className="text-xs text-muted">Shared inbox. We watch it daily.</div>
                  </div>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-line">
                <div className="text-[11px] uppercase tracking-widest text-muted font-semibold">Hours</div>
                <div className="mt-1 text-sm text-graphite">{o.hours}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FORMS */}
      <Section id="forms" className="bg-brand-cream grain">
        <div className="max-w-2xl">
          <Eyebrow>Prefer to type it out</Eyebrow>
          <H2 className="mt-4">Send us the details.</H2>
          <Lead className="mt-5">
            Pick the form that matches your situation. Submitting will open your email program with the basics already filled in. We reply the same day during business hours.
          </Lead>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* RESIDENTIAL */}
          <form
            method="post"
            action={residentialMailto}
            encType="text/plain"
            className="card p-7 flex flex-col"
          >
            <div className="text-xs uppercase tracking-widest text-brand-blue font-semibold">
              Residential
            </div>
            <div className="mt-2 font-display text-2xl text-brand-navy font-semibold">
              Request a home repair
            </div>
            <div className="mt-6 grid gap-4">
              <FormField label="Your name" name="Name" required />
              <FormField label="Address or city" name="Address" required />
              <FormField label="Best phone" name="Phone" type="tel" required />
              <FormField
                label="Machine brand and model"
                name="Machine"
                placeholder="e.g., Maytag MVWC565FW"
                required
              />
              <FormField
                label="What is it doing, or not doing"
                name="Issue"
                as="textarea"
                rows={4}
                required
              />
              <FormField
                label="Best time to come out"
                name="Window"
                placeholder="e.g., Tomorrow morning"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-navy text-white font-semibold hover:bg-brand-blue transition-colors"
            >
              Send residential request
            </button>
            <p className="mt-3 text-xs text-muted">
              This opens your email client. If you prefer a phone call, the numbers are right above.
            </p>
          </form>

          {/* COMMERCIAL */}
          <form
            method="post"
            action={commercialMailto}
            encType="text/plain"
            className="card p-7 flex flex-col bg-brand-navy text-white border-brand-navy"
          >
            <div className="text-xs uppercase tracking-widest text-brand-gold font-semibold">
              Commercial
            </div>
            <div className="mt-2 font-display text-2xl font-semibold">
              Request a commercial quote
            </div>
            <div className="mt-6 grid gap-4">
              <FormField label="Company" name="Company" dark required />
              <FormField label="Contact name and title" name="Contact" dark required />
              <FormField label="Best phone" name="Phone" type="tel" dark required />
              <FormField label="Best email" name="Email" type="email" dark required />
              <FormField
                label="Property type"
                name="PropertyType"
                placeholder="Laundromat, hotel, multi family, other"
                dark
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Washers on site" name="Washers" type="number" dark />
                <FormField label="Dryers on site" name="Dryers" type="number" dark />
              </div>
              <FormField
                label="Machine brands"
                name="Brands"
                placeholder="Speed Queen, Maytag, etc"
                dark
              />
              <FormField
                label="Plan you are interested in"
                name="Plan"
                placeholder="Bronze, Silver, Gold, or unsure"
                dark
              />
              <FormField
                label="Anything specific we should know"
                name="Notes"
                as="textarea"
                rows={3}
                dark
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-gold text-white font-semibold hover:bg-brand-gold-dark transition-colors"
            >
              Send commercial quote request
            </button>
            <p className="mt-3 text-xs text-white/60">
              Ashley will follow up, usually same day during business hours.
            </p>
          </form>
        </div>
      </Section>

      {/* SERVICE AREA NOTE */}
      <Section className="bg-white">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Service area</Eyebrow>
          <H2 className="mt-4">{business.serviceArea}.</H2>
          <Lead className="mt-5 mx-auto">
            San Francisco, the Peninsula, South Bay, East Bay, and parts of the North Bay. Not sure if you are in range? Just ask.
          </Lead>
        </div>
      </Section>
    </>
  );
}

function FormField({
  label,
  name,
  type = "text",
  as,
  rows,
  placeholder,
  required,
  dark,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "textarea";
  rows?: number;
  placeholder?: string;
  required?: boolean;
  dark?: boolean;
}) {
  const labelClass = dark
    ? "text-[11px] uppercase tracking-widest font-semibold text-white/70"
    : "text-[11px] uppercase tracking-widest font-semibold text-muted";
  const inputClass = dark
    ? "mt-1.5 w-full px-3 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-brand-gold"
    : "mt-1.5 w-full px-3 py-2.5 rounded-lg bg-white border border-line text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue";

  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required && <span className={dark ? "text-brand-gold ml-1" : "text-brand-blue ml-1"}>*</span>}
      </span>
      {as === "textarea" ? (
        <textarea
          name={name}
          rows={rows ?? 3}
          required={required}
          placeholder={placeholder}
          className={inputClass}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
    </label>
  );
}
