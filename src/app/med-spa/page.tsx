import type { Metadata } from "next";
import { CategoryOverview } from "@/components/service-pages";
import { medSpaServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Med Spa Services",
  description:
    "Botox & fillers, PRP microneedling, HydraFacial, laser hair removal, and body treatments — luxury aesthetics with medical standards in Highland Village and Highland Park, TX.",
};

export default function MedSpaPage() {
  return (
    <CategoryOverview
      category="med-spa"
      eyebrow="Med Spa"
      title={
        <>
          Luxury Aesthetics, <em className="italic text-gold">Medical Standards</em>
        </>
      }
      description="Every treatment is performed by licensed medical professionals in a boutique setting — with a philosophy of natural results. Refreshed, never frozen. You, only better."
      services={medSpaServices}
    />
  );
}
