import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/service-pages";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { locations } from "@/lib/locations";
import { generalFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book a consultation at Revive Primary Care & Med Spa — Highland Village (972) 236-7060 or Highland Park (469) 638-9368. Same-week appointments usually available.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Now"
        title={
          <>
            Let&rsquo;s Get You <em className="italic text-gold">Scheduled</em>
          </>
        }
        description="Call, or send a request and we'll reach out to confirm a time. Same-week appointments are usually available at both locations."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-3xl bg-white p-8 card-shadow sm:p-10">
            <h2 className="font-display text-3xl font-medium text-ink">Request an Appointment</h2>
            <p className="mb-8 mt-2 text-sm text-muted">
              Tell us what you need and where — we&rsquo;ll take it from there.
            </p>
            <ContactForm />
          </Reveal>

          <div className="space-y-5">
            {locations.map((loc, i) => (
              <Reveal key={loc.slug} delay={i * 0.1}>
                <div className="rounded-3xl bg-white p-7 card-shadow">
                  <h3 className="font-display text-2xl font-semibold text-ink">{loc.shortName}</h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <a
                      href={loc.phoneHref}
                      className="flex items-center gap-3 font-medium text-gold"
                    >
                      <Phone size={15} />
                      {loc.phone}
                    </a>
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-ink-soft transition-colors hover:text-gold"
                    >
                      <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                      {loc.address}, {loc.cityStateZip}
                    </a>
                    <div className="flex items-start gap-3 text-ink-soft">
                      <Clock size={15} className="mt-0.5 shrink-0 text-gold" />
                      <div className="space-y-0.5">
                        {loc.hours.map((h) => (
                          <p key={h.days}>
                            <span className="font-medium text-ink">{h.days}:</span> {h.hours}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-28 lg:px-8">
        <SectionHeading eyebrow="Quick Answers" title="Frequently Asked Questions" />
        <Reveal delay={0.1} className="mt-10">
          <FaqAccordion faqs={generalFaqs.map(({ q, a }) => ({ q, a }))} />
        </Reveal>
      </section>
    </>
  );
}
