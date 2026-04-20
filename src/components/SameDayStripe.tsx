import { owners } from "@/lib/content";

export function SameDayStripe() {
  const scheduler = owners.find((o) => o.slug === "taylor")!;
  return (
    <div className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-2 flex flex-col sm:flex-row items-center sm:justify-between gap-1.5 sm:gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2 text-[13px] sm:text-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
          <span className="font-semibold tracking-wide">
            Same day or next day Bay Area service
          </span>
          <span className="hidden md:inline text-white/60">·</span>
          <span className="hidden md:inline text-white/80">
            Monday through Saturday. We answer our own phones.
          </span>
        </div>
        <a
          href={`tel:${scheduler.phoneRaw}`}
          className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-brand-gold hover:text-white transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call {scheduler.phone}
        </a>
      </div>
    </div>
  );
}
