import type { Metadata } from "next";
import { ExternalLink, PenLine } from "lucide-react";
import { PageHero } from "@/components/service-pages";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Stars } from "@/components/ui";
import { CtaSection } from "@/components/cta-section";
import { getReviews, writeReviewUrl } from "@/lib/google-reviews";
import { locations } from "@/lib/locations";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient Reviews",
  description: `${site.googleRating}-star rated across ${site.googleReviewCount}+ Google reviews. Read what patients say about Revive Primary Care & Med Spa in Highland Village and Highland Park.`,
};

export default async function ReviewsPage() {
  const { reviews } = await getReviews();

  return (
    <>
      <PageHero
        eyebrow="Patient Stories"
        title={
          <>
            Rated <em className="italic text-gold">{site.googleRating}</em> by the People Who
            Matter Most
          </>
        }
        description={`${site.googleReviewCount}+ Google reviews across our Highland Village and Highland Park locations — here's what our patients actually say.`}
      />

      {/* Rating summary */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <Stagger className="grid gap-5 sm:grid-cols-2">
          {locations.map((loc) => (
            <StaggerItem key={loc.slug}>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-7 card-shadow">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink">{loc.shortName}</h2>
                  <div className="mt-2 flex items-center gap-2">
                    <Stars rating={loc.rating} />
                    <span className="text-sm font-semibold text-ink">{loc.rating}</span>
                    <span className="text-sm text-muted">· {loc.reviewCount} reviews</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={writeReviewUrl(loc.shortName as "Highland Village" | "Highland Park")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors duration-200 hover:bg-gold active:scale-[0.97]"
                  >
                    <PenLine size={14} />
                    Write a Review
                  </a>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read all ${loc.shortName} reviews on Google`}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-gold hover:text-gold"
                  >
                    <ExternalLink size={14} />
                    Google
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Review grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {reviews.map((review, i) => (
            <Reveal key={`${review.author}-${i}`} delay={(i % 3) * 0.06} className="mb-5 break-inside-avoid">
              <figure className="rounded-3xl bg-white p-7 card-shadow">
                <div className="flex items-center justify-between">
                  <Stars rating={review.rating} />
                  <span className="text-xs text-muted">{review.date}</span>
                </div>
                <blockquote className="mt-4 leading-relaxed text-ink-soft">
                  &ldquo;{review.text}&rdquo;
                  {review.excerpt && (
                    <span className="mt-1 block text-xs italic text-muted">
                      — excerpt, full review on Google
                    </span>
                  )}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold font-display text-base font-semibold text-white">
                    {review.author.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{review.author}</p>
                    <p className="text-xs text-muted">Google review · {review.location}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center text-sm text-muted">
          Reviews sourced from Google.{" "}
          <a
            href={locations[0].mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold underline-offset-4 hover:underline"
          >
            Read all {site.googleReviewCount}+ reviews →
          </a>
        </Reveal>
      </section>

      <CtaSection
        title="Experience It Yourself"
        subtitle="Join hundreds of patients who found their new healthcare home at Revive."
      />
    </>
  );
}
