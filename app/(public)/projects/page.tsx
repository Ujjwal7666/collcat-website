import type { Metadata } from "next";

import { mockCaseStudies } from "@/app/(public)/_lib/mock-content";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { ProjectGrid } from "@/app/_components/project-grid";
import { Section } from "@/app/_components/section";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Review Collcat’s completed-work case-study preview.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Hero eyebrow="Case studies" title="Completed work deserves its own story." description="This preview collection is separate from the service catalogue. The fictionalised examples demonstrate the future structure for approved work, outcomes, and context." compact />
      <Section>
        <ProjectGrid caseStudies={mockCaseStudies} />
      </Section>
      <CTASection title="Looking for a relevant service?" description="Explore the consultancy areas behind these case-study previews, or start a conversation directly." actionLabel="Explore services" actionHref="/services" />
    </>
  );
}
