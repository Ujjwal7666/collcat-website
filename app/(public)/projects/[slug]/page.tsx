import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseStudyStory } from "@/app/_components/case-study-story";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { MediaFrame } from "@/app/_components/media-frame";
import { Section } from "@/app/_components/section";
import { getPublishedCaseStudy } from "@/app/_lib/content/published-content";

type CaseStudyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getPublishedCaseStudy(slug);

  if (!caseStudy) notFound();

  return {
    description: caseStudy.seo_description ?? caseStudy.summary,
    title: caseStudy.seo_title ?? caseStudy.title,
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const caseStudy = await getPublishedCaseStudy(slug);

  if (!caseStudy) notFound();

  return (
    <>
      <Hero
        eyebrow="Case study"
        title={caseStudy.title}
        description={caseStudy.summary}
        actions={[{ href: "/contact", label: "Discuss a similar need" }]}
        visual={<MediaFrame src={caseStudy.imageUrl ?? undefined} alt={caseStudy.primary_image_alt ?? ""} ratio="hero" priority />}
        compact
      />
      <Section className="!py-8 tablet:!py-10">
        <nav aria-label="Breadcrumb" className="text-sm text-secondary">
          <Link href="/" className="underline underline-offset-4">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/projects" className="underline underline-offset-4">Case Studies</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{caseStudy.title}</span>
        </nav>
      </Section>
      {caseStudy.client_name || caseStudy.client_context || caseStudy.project_year ? (
        <Section className="!py-8 tablet:!py-10">
          <dl className="grid gap-5 tablet:grid-cols-3">
            {caseStudy.client_name ? <div><dt className="text-sm font-semibold text-brand-700">Client</dt><dd className="mt-1 text-primary">{caseStudy.client_name}</dd></div> : null}
            {caseStudy.client_context ? <div><dt className="text-sm font-semibold text-brand-700">Context</dt><dd className="mt-1 text-primary">{caseStudy.client_context}</dd></div> : null}
            {caseStudy.project_year ? <div><dt className="text-sm font-semibold text-brand-700">Year</dt><dd className="mt-1 text-primary">{caseStudy.project_year}</dd></div> : null}
          </dl>
        </Section>
      ) : null}
      <CaseStudyStory caseStudy={caseStudy} />
      {caseStudy.relatedService ? <Section tone="subtle"><p className="text-secondary">Related Service: <Link href={`/services/${caseStudy.relatedService.slug}`} className="font-semibold text-brand-700 underline underline-offset-4">{caseStudy.relatedService.title}</Link></p></Section> : null}
      <CTASection title="Discuss a similar need." description="Share the context behind your priority and Collcat can help identify the right starting point." actionLabel="Contact Collcat" actionHref="/contact" />
    </>
  );
}
