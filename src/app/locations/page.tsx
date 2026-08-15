import type { Metadata } from "next";
import { PageHero } from "@/components/service-pages";
import { LocationsSection } from "@/components/home/locations-section";
import { CtaSection } from "@/components/cta-section";
import { Reveal } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Locations & Hours",
  description:
    "Visit Revive in Highland Village (2570 FM 407 #160) or Highland Park (3330 Douglas Ave, Dallas). Serving Frisco, McKinney, Colleyville, and the greater DFW area.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Find Us"
        title={
          <>
            Care Close to <em className="italic text-gold">Home</em>
          </>
        }
        description="Two boutique clinics on either side of the metroplex — same providers-first philosophy, same elevated standard of care."
      />
      <div className="-mt-24">
        <LocationsSection />
      </div>
      <Reveal className="mx-auto max-w-3xl px-6 pb-24 text-center text-muted">
        <p>
          Proudly serving {site.servingAreas.join(", ")} — and patients who drive from much
          further because it&rsquo;s worth it.
        </p>
      </Reveal>
      <CtaSection />
    </>
  );
}
