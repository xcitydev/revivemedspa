import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/service-pages";
import { Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink } from "@/components/ui";
import { CtaSection } from "@/components/cta-section";
import { specials } from "@/lib/specials";

export const metadata: Metadata = {
  title: "Specials & Packages",
  description:
    "Current offers at Revive: PRP microneedling packages, Retatrutide weight loss from $249/month, skin rejuvenation bundles, and 50% off your first month of medical weight loss.",
};

export default function SpecialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Limited-Time Offers"
        title={
          <>
            This Season&rsquo;s <em className="italic text-gold">Specials</em>
          </>
        }
        description="Curated packages and introductory offers across our med spa and weight loss programs. Offers change seasonally — call to confirm availability."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {specials.map((special) => (
            <StaggerItem key={special.slug} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 card-shadow sm:p-10">
                {special.badge && (
                  <span className="absolute right-7 top-7 rounded-full bg-gold-pale px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    {special.badge}
                  </span>
                )}
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
                  {special.title}
                </p>
                <h2 className="mt-3 max-w-sm font-display text-3xl font-medium leading-tight text-ink">
                  {special.headline}
                </h2>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-semibold text-gold-gradient">
                    {special.price}
                  </span>
                  {special.regularPrice && (
                    <span className="text-base text-muted line-through">{special.regularPrice}</span>
                  )}
                </div>
                <p className="mt-4 leading-relaxed text-muted">{special.description}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {special.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-pale text-gold">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                {special.note && <p className="mt-4 text-xs italic text-muted">{special.note}</p>}
                <div className="mt-7">
                  <ButtonLink href="/contact" variant="ink">
                    {special.ctaLabel}
                  </ButtonLink>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaSection
        title="Not Sure Which Offer Fits?"
        subtitle="Book a free consultation and we'll match a plan to your goals — no pressure, ever."
      />
    </>
  );
}
