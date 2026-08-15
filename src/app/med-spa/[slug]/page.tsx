import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/service-pages";
import { getService, medSpaServices } from "@/lib/services";

export function generateStaticParams() {
  return medSpaServices.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService("med-spa", slug);
  if (!service) return {};
  return {
    title: service.name,
    description: `${service.tagline} ${service.description}`,
  };
}

export default async function MedSpaServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService("med-spa", slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
