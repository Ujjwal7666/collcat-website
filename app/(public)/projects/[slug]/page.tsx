import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getMockCaseStudy, mockCaseStudies } from "@/app/(public)/_lib/mock-content";
import { CaseStudyStory } from "@/app/_components/case-study-story";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { PreviewVisual } from "@/app/_components/preview-visual";
import { Section } from "@/app/_components/section";

type CaseStudyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return mockCaseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({ params }: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getMockCaseStudy(slug);

  if (!caseStudy) return { title: "Case study not found" };

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const caseStudy = getMockCaseStudy(slug);

  if (!caseStudy) notFound();

  return (
    <>
      <Hero
        eyebrow="Case study preview"
        title={caseStudy.title}
        description={caseStudy.introduction}
        actions={[{ href: "/contact", label: "Discuss a similar need" }]}
        visual={<PreviewVisual label={caseStudy.visualLabel} tone="plum" ratio="hero" />}
        compact
      />
      {caseStudy.relatedServiceSlug && caseStudy.relatedServiceName ? (
        <Section className="!py-8 tablet:!py-10">
          <p className="text-sm text-secondary">
            Related service: <Link href={`/services/${caseStudy.relatedServiceSlug}`} className="font-semibold text-brand-700 underline underline-offset-4">{caseStudy.relatedServiceName}</Link>
          </p>
        </Section>
      ) : null}
      <CaseStudyStory caseStudy={caseStudy} />
      <CTASection title="Explore the relevant service." description="See how the service offer and its completed-work stories stay connected without becoming the same content type." actionLabel="View services" actionHref="/services" />
    </>
  );
}
