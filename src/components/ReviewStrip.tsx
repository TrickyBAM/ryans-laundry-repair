import { reviews, type Review } from "@/lib/content";
import { Section, Eyebrow, H2 } from "@/components/Section";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-brand-gold" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const content = (
    <div className="h-full flex flex-col card p-6 hover:shadow-md transition-shadow">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 text-[15px] text-graphite leading-relaxed flex-1">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
        <div>
          <div className="font-semibold text-brand-navy text-sm">{review.author}</div>
          <div className="text-xs text-muted">{review.location}</div>
        </div>
        <div className="text-[11px] uppercase tracking-wider text-muted font-semibold">
          {review.source}
        </div>
      </div>
    </div>
  );

  if (review.sourceUrl) {
    return (
      <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
        {content}
      </a>
    );
  }
  return content;
}

function PlaceholderCard() {
  return (
    <div className="h-full flex flex-col card p-6 bg-brand-cream/60 items-center justify-center text-center">
      <div className="w-10 h-10 rounded-full bg-brand-sand flex items-center justify-center text-brand-gold-dark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
      <div className="mt-3 font-display text-base text-brand-navy font-semibold">
        More to come
      </div>
      <div className="mt-1.5 text-[13px] text-graphite/80 max-w-[17rem] leading-relaxed">
        We are serving more Bay Area neighbors every week. Their words will live here.
      </div>
    </div>
  );
}

export function ReviewStrip() {
  const verified = reviews.filter((r) => r.verified).slice(0, 3);
  const slotsToFill = Math.max(0, 3 - verified.length);

  return (
    <Section className="bg-white">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div className="max-w-xl">
          <Eyebrow>What Bay Area neighbors say</Eyebrow>
          <H2 className="mt-4">In their words.</H2>
        </div>
        <div className="text-sm text-muted">
          Real customers. Real machines. Real repairs.
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {verified.map((r, i) => (
          <ReviewCard key={`${r.author}-${i}`} review={r} />
        ))}
        {Array.from({ length: slotsToFill }).map((_, i) => (
          <PlaceholderCard key={`placeholder-${i}`} />
        ))}
      </div>
    </Section>
  );
}
