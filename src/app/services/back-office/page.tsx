import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";

const service = getServiceBySlug("back-office")!;

export const metadata: Metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  ogImage: service.image,
});

export default function BackOfficePage() {
  return <ServiceDetailTemplate service={service} variant="split-matrix" />;
}
