import Link from "next/link";
import { Stars } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { seedReviews } from "@/lib/reviews";
import { site } from "@/lib/site";

/**
 * Continuous CSS marquee of review cards. The track duplicates its content
 * so the -50% translate loops seamlessly; it pauses on hover and is disabled
 * entirely under prefers-reduced-motion (globals.css), where it becomes a
 * scrollable row.
 */
export function ReviewsMarquee() {
  const doubled = [...seedReviews, ...seedReviews];
  return (
    <section className="overflow-hidden bg-cream-deep/60 py-24 lg:py-28">
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Patient Stories
        </p>
        <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
          Loved by <em className="italic text-gold">{site.googleReviewCount}+</em> Patients
        </h2>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Stars rating={site.googleRating} />
          <span className="text-sm font-medium text-muted">
            {site.googleRating} average on Google
          </span>
        </div>
      </Reveal>

      <div className="relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-cream to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-cream to-transparent" />
        <div className="marquee-track flex w-max animate-marquee gap-5 motion-reduce:w-full motion-reduce:overflow-x-auto">
          {doubled.map((review, i) => (
            <figure
              key={`${review.author}-${i}`}
              aria-hidden={i >= seedReviews.length}
              className="w-80 shrink-0 rounded-2xl bg-white p-6 card-shadow"
            >
              <Stars rating={review.rating} />
              <blockquote className="mt-3 line-clamp-5 text-sm leading-relaxed text-ink-soft">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold font-display text-sm font-semibold text-white">
                  {review.author.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{review.author}</p>
                  <p className="text-xs text-muted">{review.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/reviews"
          className="text-sm font-medium text-gold underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Read all patient reviews →
        </Link>
      </div>
    </section>
  );
}
