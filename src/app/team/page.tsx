import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { FounderSection } from "@/components/about/FounderSection";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Team | Leadership & Founders | Trimbis Technology Private Limited",
  description:
    "Meet the leadership and founding team driving Trimbis Technology Private Limited across BPO, customer experience management, sales operations, and IT solutions.",
  path: "/team/",
  ogImage: "/images/about/corporate-team.webp",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team/" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Team" },
        ]}
        eyebrow="Our Team"
        title="Leadership Driving Service Excellence."
        description="Meet the people guiding Trimbis Technology Private Limited with a shared commitment to operational integrity, innovation, and long-term client value."
        image="/images/about/corporate-team.webp"
        imageAlt="Illustrative photograph of corporate leadership and team collaboration in a bright modern office"
        metaLabel="Leadership"
        metaValue="Founding Team"
      />

      <FounderSection
        id="leadership-team"
        eyebrow="Our Team"
        heading="Meet Our Leadership & Founding Team."
        description="The leadership team at Trimbis Technology shares a commitment to innovation, professional excellence and sustainable business growth. Together, they are focused on building a trusted business solutions company that delivers meaningful value to its clients."
        surface="white"
        members={siteConfig.teamMembers}
      />

      <CtaBanner />
    </>
  );
}
