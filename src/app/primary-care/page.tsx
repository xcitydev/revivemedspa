import type { Metadata } from "next";
import { CategoryOverview } from "@/components/service-pages";
import { primaryCareServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Primary Care Services",
  description:
    "Preventive checkups, women's health, hormone therapy, telemedicine, medication management, IV hydration, allergy testing, and medical weight loss in Highland Village and Highland Park, TX.",
};

export default function PrimaryCarePage() {
  return (
    <CategoryOverview
      category="primary-care"
      eyebrow="Primary Care"
      title={
        <>
          Medicine That <em className="italic text-gold">Knows Your Name</em>
        </>
      }
      description="Unhurried, concierge-level primary care from providers who listen. From annual physicals to hormone balance and physician-guided weight loss — we treat you, not just your chart."
      services={primaryCareServices}
    />
  );
}
