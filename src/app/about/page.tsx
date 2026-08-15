import type { Metadata } from "next";
import { HeartHandshake, Microscope, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/service-pages";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { CtaSection } from "@/components/cta-section";
import { StatsBand } from "@/components/home/stats-band";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Revive blends concierge-level primary care with luxury med spa treatments. Meet the philosophy behind DFW's 4.8-star clinic.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Patients, Not Charts",
    text: "Our providers sit down, ask about you, and actually listen. Every review that mentions 'they took their time' is the point.",
  },
  {
    icon: Microscope,
    title: "Medicine First",
    text: "Every aesthetic treatment is performed by licensed medical professionals — RNs, NPs, and physicians — to clinical standards.",
  },
  {
    icon: Sparkles,
    title: "Natural Results",
    text: "Refreshed, never frozen. We dose conservatively, build gradually, and design for how you want to feel — not a trend.",
  },
  {
    icon: Users,
    title: "One Roof, Whole You",
    text: "Your annual physical, your hormones, your skin, your confidence — coordinated by one team that knows your whole story.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={
          <>
            One Destination.{" "}
            <em className="italic text-gold">Two Paths to Wellness.</em>
          </>
        }
        description="Revive was built on a simple idea: the place that manages your health should be the place that helps you feel amazing about yourself — and neither should feel like a factory."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-display text-2xl italic leading-relaxed text-ink-soft sm:text-3xl">
            &ldquo;Modern medicine meets elevated self-care — a boutique clinic where
            each patient feels like our only patient.&rdquo;
          </p>
          <div className="gold-rule mx-auto mt-8 w-32" />
        </Reveal>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <StaggerItem key={value.title} className="h-full">
              <div className="h-full rounded-3xl bg-white p-7 card-shadow">
                <value.icon size={26} strokeWidth={1.5} className="text-gold" />
                <h2 className="mt-4 font-display text-xl font-semibold text-ink">{value.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <StatsBand />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeading
          eyebrow="The Revive Difference"
          title={
            <>
              Renew. Revive. <em className="italic text-gold">Glow.</em>
            </>
          }
          description="From a gentle blood draw at your annual physical to the final session of your microneedling series, the standard is the same: unhurried, expert, personal. That's why patients drive across the metroplex — and why they bring their families."
        />
      </section>

      <CtaSection />
    </>
  );
}
