import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { ServiceIcon } from "@/components/service-icon";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaSection } from "@/components/cta-section";
import type { Service, ServiceCategory } from "@/lib/services";

/* ---------- Category overview page (/primary-care, /med-spa) ---------- */

type OverviewProps = {
  category: ServiceCategory;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  services: Service[];
};

export function CategoryOverview({ category, eyebrow, title, description, services }: OverviewProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <Link
                href={`/${category}/${service.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-white p-8 card-shadow"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-pale/60 text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-white">
                  <ServiceIcon icon={service.icon} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
                  {service.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-gold">{service.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
                  Explore
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaSection />
    </>
  );
}

/* ---------- Service detail page (/primary-care/[slug] etc.) ---------- */

export function ServiceDetail({ service }: { service: Service }) {
  const categoryLabel = service.category === "primary-care" ? "Primary Care" : "Med Spa";
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <div
          aria-hidden
          className="absolute -right-40 -top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,185,140,0.3),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted">
              <Link href={`/${service.category}`} className="transition-colors hover:text-gold">
                {categoryLabel}
              </Link>
              <span className="text-gold">/</span>
              <span className="text-gold">{service.navLabel}</span>
            </nav>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.05] text-ink sm:text-6xl">
              {service.name}
            </h1>
            <p className="mt-4 font-display text-2xl italic text-gold">{service.tagline}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {service.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/contact" variant="ink" size="lg">
                Book a Consultation
              </ButtonLink>
              <ButtonLink href="/specials" variant="outline" size="lg">
                See Related Specials
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-medium text-ink">Why Patients Choose It</h2>
            <ul className="mt-6 space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-pale text-gold">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="text-ink-soft">{benefit}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-medium text-ink">What to Expect</h2>
            <ol className="mt-6 space-y-6">
              {service.process.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-lg font-semibold text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
          <SectionHeading eyebrow="Good to Know" title="Frequently Asked Questions" />
          <Reveal delay={0.1} className="mt-10">
            <FaqAccordion faqs={service.faqs} />
          </Reveal>
        </section>
      )}

      <CtaSection
        title={`Ready to Start ${service.navLabel}?`}
        subtitle="Book a consultation at Highland Village or Highland Park — our team will build a plan around you."
      />
    </>
  );
}

/* ---------- Shared page hero for top-level pages ---------- */

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36">
      <div
        aria-hidden
        className="absolute -right-40 -top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,185,140,0.3),transparent_65%)]"
      />
      <Reveal className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          <span className="inline-block h-px w-10 bg-gold" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        )}
      </Reveal>
    </section>
  );
}
