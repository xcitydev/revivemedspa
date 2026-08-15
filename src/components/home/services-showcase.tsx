"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { ServiceIcon } from "@/components/service-icon";
import { medSpaServices, primaryCareServices, type Service } from "@/lib/services";

const tabs = [
  { key: "med-spa", label: "Med Spa", services: medSpaServices },
  { key: "primary-care", label: "Primary Care", services: primaryCareServices },
] as const;

export function ServicesShowcase() {
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("med-spa");
  const current = tabs.find((t) => t.key === active)!;

  return (
    <section className="bg-cream-deep/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything Under One Roof"
          description="Twelve services, two disciplines, one standard of care."
        />

        {/* Tab switch */}
        <div className="mt-10 flex justify-center">
          <div className="relative flex rounded-full bg-white p-1.5 card-shadow">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                aria-pressed={active === tab.key}
                className={`relative z-10 rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  active === tab.key ? "text-cream" : "text-ink hover:text-gold"
                }`}
              >
                {active === tab.key && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
            transition={{ type: "spring", duration: 0.4, bounce: 0 }}
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {current.services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/${service.category}/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl bg-white p-6 card-shadow"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-pale/60 text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-white">
        <ServiceIcon icon={service.icon} size={20} />
      </span>
      <h3 className="mt-4 font-display text-xl font-semibold text-ink">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
        Learn more
        <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
