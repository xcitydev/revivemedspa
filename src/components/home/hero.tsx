"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Stars } from "@/components/ui";
import { site } from "@/lib/site";

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { type: "spring" as const, duration: 0.7, bounce: 0, delay },
});

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      {/* Layered ambient background — static, no vestibular motion */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-cream" />
        <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(212,185,140,0.35),transparent_65%)]" />
        <div className="absolute -bottom-56 -left-32 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(176,141,87,0.22),transparent_65%)]" />
        <div className="absolute right-[12%] top-[18%] hidden h-72 w-px rotate-[24deg] bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />
        <div className="absolute right-[18%] top-[30%] hidden h-72 w-px rotate-[24deg] bg-gradient-to-b from-transparent via-gold/30 to-transparent lg:block" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            {...enter(0.05)}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
          >
            <span className="inline-block h-px w-10 bg-gold" />
            Primary Care & Med Spa · DFW
          </motion.p>

          <motion.h1
            {...enter(0.15)}
            className="font-display text-5xl font-medium leading-[1.05] text-ink sm:text-6xl lg:text-7xl"
          >
            Modern Medicine Meets{" "}
            <em className="text-gold-gradient not-italic">Elevated</em>{" "}
            <span className="italic">Self-Care</span>
          </motion.h1>

          <motion.p
            {...enter(0.28)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            One destination, two paths to wellness. Concierge-level primary care and
            luxury aesthetics under one roof — in Highland Village and Highland Park.
          </motion.p>

          <motion.div {...enter(0.4)} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-cream transition-all duration-200 hover:bg-gold active:scale-[0.97]"
            >
              Book a Consultation
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-8 py-4 font-medium text-ink transition-colors duration-200 hover:border-gold hover:text-gold active:scale-[0.97]"
            >
              <Phone size={16} />
              {site.phone}
            </a>
          </motion.div>

          <motion.div {...enter(0.52)} className="mt-12">
            <Link
              href="/reviews"
              className="group inline-flex items-center gap-4 rounded-2xl bg-white/70 py-3 pl-4 pr-5 card-shadow backdrop-blur-sm"
            >
              <div className="flex -space-x-2" aria-hidden>
                {["R", "V", "G"].map((ch, i) => (
                  <span
                    key={i}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-cream bg-gradient-to-br from-gold-light to-gold font-display text-sm font-semibold text-white"
                  >
                    {ch}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Stars rating={site.googleRating} />
                  <span className="text-sm font-semibold text-ink">{site.googleRating}</span>
                </div>
                <p className="text-xs text-muted transition-colors group-hover:text-gold">
                  {site.googleReviewCount}+ Google reviews across two locations
                </p>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="h-12 w-px bg-gradient-to-b from-transparent via-ink/30 to-ink/60" />
      </motion.div>
    </section>
  );
}
