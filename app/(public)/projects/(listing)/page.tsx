import type { Metadata } from "next";

import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { ProjectGrid } from "@/app/_components/project-grid";
import { Section } from "@/app/_components/section";
import { getPublishedCaseStudies } from "@/app/_lib/content/published-content";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Review Collcat’s published completed-work Case Studies.",
};

export const dynamic = "force-dynamic";

export default async function CaseStudiesPage() {
  const caseStudies = await getPublishedCaseStudies();
  return (
    <>
      <Hero eyebrow="Case studies" title="Completed work deserves its own story." description="Explore published examples of Collcat’s work, the context behind each engagement, and the approach taken." compact />
      <Section><ProjectGrid caseStudies={caseStudies} /></Section>
      <CTASection title="Looking for a relevant service?" description="Explore the consultancy areas behind this completed work, or start a conversation directly." actionLabel="Explore services" actionHref="/services" />
    </>
  );
}
