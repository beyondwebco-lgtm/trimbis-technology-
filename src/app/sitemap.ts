import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/about/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/leadership/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/team/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/services/", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/industries/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/market-experience/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/global-presence/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/why-trimbis/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/quality-security/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/compliance/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/culture/", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/partnership/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/consultation/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/careers/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions/", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cookie-policy/", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const serviceRoutes = servicesData.map((service) => ({
    path: service.href,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const lastModified = new Date();

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
