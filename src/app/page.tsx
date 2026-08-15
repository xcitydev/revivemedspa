import { Hero } from "@/components/home/hero";
import { TwoPaths } from "@/components/home/two-paths";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { StatsBand } from "@/components/home/stats-band";
import { SpecialsPreview } from "@/components/home/specials-preview";
import { ReviewsMarquee } from "@/components/home/reviews-marquee";
import { LocationsSection } from "@/components/home/locations-section";
import { CtaSection } from "@/components/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoPaths />
      <ServicesShowcase />
      <StatsBand />
      <SpecialsPreview />
      <ReviewsMarquee />
      <LocationsSection />
      <CtaSection />
    </>
  );
}
