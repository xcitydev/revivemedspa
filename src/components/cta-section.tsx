import Link from "next/link";
import { Phone } from "lucide-react";
import { Reveal } from "@/components/motion";
import { site } from "@/lib/site";

export function CtaSection({
  title = "Ready to Feel Like Yourself Again?",
  subtitle = "Book a consultation at either location — same-week appointments are usually available.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 lg:py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[28rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,141,87,0.25),transparent_65%)]"
      />
      <Reveal className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Renew · Revive · Glow
        </p>
        <h2 className="font-display text-4xl font-medium leading-[1.1] text-cream sm:text-6xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-cream/60">{subtitle}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-gold px-9 py-4 font-medium text-white shadow-[0_8px_32px_-8px_rgba(176,141,87,0.7)] transition-all duration-200 hover:bg-gold-light hover:text-ink active:scale-[0.97]"
          >
            Book a Consultation
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-9 py-4 font-medium text-cream transition-colors duration-200 hover:border-gold hover:text-gold active:scale-[0.97]"
          >
            <Phone size={16} />
            {site.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
