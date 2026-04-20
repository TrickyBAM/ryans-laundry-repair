import Image from "next/image";
import Link from "next/link";
import type { Owner } from "@/lib/content";

export function OwnerCard({
  owner,
  compact = false,
}: {
  owner: Owner;
  compact?: boolean;
}) {
  return (
    <div className="group">
      <div
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-brand-sand"
        style={{ boxShadow: "0 1px 2px rgba(11, 37, 69, 0.04), 0 8px 24px rgba(11, 37, 69, 0.06)" }}
      >
        <Image
          src={owner.photo}
          alt={`${owner.name}, ${owner.role}`}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 40vw, 80vw"
          style={{ objectFit: "cover", objectPosition: owner.objectPosition ?? "center" }}
          priority={owner.slug === "ryan"}
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />
      </div>
      <div className={compact ? "mt-4" : "mt-5"}>
        <div className="font-display text-xl text-brand-navy font-semibold leading-tight">
          {owner.name}
        </div>
        <div className="text-sm text-muted mt-0.5">{owner.role}</div>
        {!compact && (
          <p className="mt-3 text-[15px] text-graphite leading-relaxed">{owner.bio}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link
            href={`tel:${owner.phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-medium text-brand-navy hover:text-brand-blue"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {owner.phone}
          </Link>
        </div>
      </div>
    </div>
  );
}
