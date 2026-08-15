import { Clock, MapPin, Phone } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading, Stars } from "@/components/ui";
import { locations } from "@/lib/locations";
import { site } from "@/lib/site";

export function LocationsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="Visit Us"
        title={
          <>
            Two Locations, One <em className="italic text-gold">Standard</em>
          </>
        }
        description={`Proudly serving ${site.servingAreas.slice(0, 5).join(", ")} and the greater Dallas–Fort Worth area.`}
      />

      <Stagger className="mt-14 grid gap-6 lg:grid-cols-2">
        {locations.map((loc) => (
          <StaggerItem key={loc.slug} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-white p-8 card-shadow sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl font-medium text-ink">{loc.shortName}</h3>
                  <p className="mt-1 text-sm text-muted">{loc.neighborhood}</p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-gold-pale/50 px-3 py-1.5">
                  <Stars rating={loc.rating} />
                  <span className="text-xs font-semibold text-ink">{loc.rating}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-ink-soft transition-colors hover:text-gold"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  {loc.address}, {loc.cityStateZip}
                </a>
                <a
                  href={loc.phoneHref}
                  className="flex items-center gap-3 text-ink-soft transition-colors hover:text-gold"
                >
                  <Phone size={16} className="shrink-0 text-gold" />
                  {loc.phone}
                </a>
                <div className="flex items-start gap-3 text-ink-soft">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                  <dl className="space-y-1">
                    {loc.hours.map((h) => (
                      <div key={h.days} className="flex gap-3">
                        <dt className="w-16 shrink-0 font-medium text-ink">{h.days}</dt>
                        <dd>{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={loc.phoneHref}
                  className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors duration-200 hover:bg-gold active:scale-[0.97]"
                >
                  Call to Book
                </a>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-gold hover:text-gold active:scale-[0.97]"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
