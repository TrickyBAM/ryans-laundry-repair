import Link from "next/link";
import { business, owners, brandsServiced, brandsNotServiced } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-display text-2xl font-semibold">{business.name}</div>
            <p className="mt-3 text-white/80 max-w-xs">
              Family owned washer and dryer repair across the San Francisco Bay Area. Three owners, one family, zero handoffs.
            </p>
            <p className="mt-4 text-sm text-white/70">
              <a
                href={`mailto:${business.email}`}
                className="underline decoration-brand-gold/60 underline-offset-4 hover:text-brand-gold"
              >
                {business.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold/90 font-semibold">
              Talk to an owner
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {owners.map((o) => (
                <li key={o.slug}>
                  <div className="font-medium">{o.name}</div>
                  <div className="text-white/70 text-[13px]">{o.role}</div>
                  <a
                    href={`tel:${o.phoneRaw}`}
                    className="text-white hover:text-brand-gold underline decoration-transparent hover:decoration-brand-gold/60 underline-offset-4"
                  >
                    {o.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold/90 font-semibold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/residential" className="text-white/85 hover:text-white">Residential repair</Link></li>
              <li><Link href="/commercial" className="text-white/85 hover:text-white">Commercial and PMAs</Link></li>
              <li><Link href="/managed-laundry" className="text-white/85 hover:text-white">Managed Laundry</Link></li>
              <li><Link href="/about" className="text-white/85 hover:text-white">About the family</Link></li>
              <li><Link href="/contact" className="text-white/85 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold/90 font-semibold">
              Brands
            </h3>
            <ul className="mt-4 space-y-1 text-sm text-white/85">
              {brandsServiced.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-white/60 leading-relaxed">
              We do not service {brandsNotServiced.join(", ")}.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold/90 font-semibold">
              Credentials
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              <li>Licensed and insured</li>
              <li>Certificate of Insurance available on request</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:gap-0 items-start sm:items-center justify-between text-xs text-white/60">
          <div>
            &copy; {new Date().getFullYear()} {business.name}. {business.serviceArea}.
          </div>
          <div>{business.hoursNote}</div>
        </div>
      </div>
    </footer>
  );
}
