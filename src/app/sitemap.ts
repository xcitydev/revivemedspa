import type { MetadataRoute } from "next";
import { medSpaServices, primaryCareServices } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/primary-care",
    "/med-spa",
    "/specials",
    "/reviews",
    "/locations",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = [
    ...primaryCareServices.map((s) => `/primary-care/${s.slug}`),
    ...medSpaServices.map((s) => `/med-spa/${s.slug}`),
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
