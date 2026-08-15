import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { specials } from "@/lib/specials";

export function SpecialsPreview() {
  const featured = specials.slice(0, 3);
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Limited-Time Offers"
        title={
          <>
            Current <em className="italic text-gold">Specials</em>
          </>
        }
        description="Elevated results shouldn't break the bank. Explore this season's curated offers."
      />

      <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
        {featured.map((special) => (
          <StaggerItem key={special.slug} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 card-shadow">
              {special.badge && (
                <span className="absolute right-6 top-6 rounded-full bg-gold-pale px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-gold">
                  {special.badge}
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
                {special.title}
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-4xl font-semibold text-ink">{special.price}</span>
                {special.regularPrice && (
                  <span className="text-sm text-muted line-through">{special.regularPrice}</span>
                )}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {special.description}
              </p>
              <Link
                href="/specials"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold"
              >
                {special.ctaLabel}
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-10 text-center">
        <ButtonLink href="/specials" variant="outline">
          View All Specials
        </ButtonLink>
      </div>
    </section>
  );
}
