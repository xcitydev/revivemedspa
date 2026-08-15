"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const stats = [
  { value: 4.8, decimals: 1, suffix: "", label: "Google rating" },
  { value: 540, decimals: 0, suffix: "+", label: "Patient reviews" },
  { value: 2, decimals: 0, suffix: "", label: "DFW locations" },
  { value: 12, decimals: 0, suffix: "+", label: "Services offered" },
] as const;

export function StatsBand() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", duration: 0.55, bounce: 0, delay: i * 0.08 }}
            className="text-center"
          >
            <p className="font-display text-5xl font-medium text-gold-gradient sm:text-6xl">
              <Counter target={stat.value} decimals={stat.decimals} />
              {stat.suffix}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.25em] text-cream/50">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** Counts up once when scrolled into view; renders the final value instantly under reduced motion. */
function Counter({ target, decimals }: { target: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reduced]);

  return <span ref={ref}>{display.toFixed(decimals)}</span>;
}
