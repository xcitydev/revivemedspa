import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { locations } from "@/lib/locations";
import { primaryCareServices, medSpaServices } from "@/lib/services";
import { site } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              {site.tagline}. One destination, two paths to wellness — serving{" "}
              {site.servingAreas.slice(0, 5).join(", ")} and the greater DFW area.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Revive on Instagram"
                className="rounded-full border border-cream/20 p-2.5 transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.phoneHref}
                aria-label={`Call ${site.phone}`}
                className="rounded-full border border-cream/20 p-2.5 transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Primary Care
            </h3>
            <ul className="mt-4 space-y-2.5">
              {primaryCareServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/primary-care/${s.slug}`}
                    className="text-sm text-cream/60 transition-colors duration-150 hover:text-gold"
                  >
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Med Spa</h3>
            <ul className="mt-4 space-y-2.5">
              {medSpaServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/med-spa/${s.slug}`}
                    className="text-sm text-cream/60 transition-colors duration-150 hover:text-gold"
                  >
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Specials", href: "/specials" },
                { label: "Reviews", href: "/reviews" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/60 transition-colors duration-150 hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Locations
            </h3>
            <div className="mt-4 space-y-6">
              {locations.map((loc) => (
                <div key={loc.slug}>
                  <p className="font-display text-lg text-cream">{loc.shortName}</p>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-start gap-2 text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    <MapPin size={14} className="mt-0.5 shrink-0 text-gold" />
                    {loc.address}, {loc.cityStateZip}
                  </a>
                  <a
                    href={loc.phoneHref}
                    className="mt-1 flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    <Phone size={14} className="shrink-0 text-gold" />
                    {loc.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-cream/40 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>
              Renew · Revive · Glow
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
