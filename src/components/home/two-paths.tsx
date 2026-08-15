"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, HeartPulse, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/ui";

const paths = [
  {
    href: "/primary-care",
    icon: HeartPulse,
    title: "Primary Care",
    subtitle: "Medicine that knows your name",
    description:
      "Annual physicals, women's health, hormone therapy, telemedicine, and physician-guided weight loss — unhurried care from providers who listen.",
    items: ["Preventive Checkups", "Hormone Therapy", "Medical Weight Loss", "Allergy Testing"],
    theme: "bg-ink text-cream",
    itemColor: "text-cream/70",
  },
  {
    href: "/med-spa",
    icon: Sparkles,
    title: "Med Spa",
    subtitle: "Luxury aesthetics, medical standards",
    description:
      "Botox and fillers, PRP microneedling, HydraFacial, and laser hair removal — performed by licensed medical professionals in a boutique setting.",
    items: ["Botox & Fillers", "PRP Microneedling", "HydraFacial", "Laser Hair Removal"],
    theme: "bg-gradient-to-br from-gold-pale via-cream-deep to-gold-pale text-ink",
    itemColor: "text-ink/70",
  },
] as const;

export function TwoPaths() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        eyebrow="One Destination"
        title={
          <>
            Two Paths to <em className="italic text-gold">Wellness</em>
          </>
        }
        description="Whether you're here for your health or your glow — or both — every visit begins with a provider who takes the time to know you."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {paths.map((path, i) => (
          <Reveal key={path.href} delay={i * 0.12}>
            <Link href={path.href} className="group block h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-8 sm:p-10 ${path.theme}`}
              >
                <div className="flex items-start justify-between">
                  <path.icon size={32} className="text-gold" strokeWidth={1.5} />
                  <span className="rounded-full border border-current/20 p-2.5 opacity-60 transition-all duration-200 group-hover:border-gold group-hover:text-gold group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <h3 className="mt-8 font-display text-4xl font-medium">{path.title}</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.2em] text-gold">
                  {path.subtitle}
                </p>
                <p className={`mt-4 max-w-md leading-relaxed ${path.itemColor}`}>
                  {path.description}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {path.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full border border-current/15 px-4 py-1.5 text-sm ${path.itemColor}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
