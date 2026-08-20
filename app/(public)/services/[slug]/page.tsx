import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getMockService, mockCaseStudies, mockServices } from "@/app/(public)/_lib/mock-content";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { PreviewVisual } from "@/app/_components/preview-visual";
import { ProjectGrid } from "@/app/_components/project-grid";
import { Section } from "@/app/_components/section";
import { SectionHeading } from "@/app/_components/section-heading";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return mockServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getMockService(slug);

  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getMockService(slug);

  if (!service) notFound();

  const relatedCaseStudies = mockCaseStudies.filter((caseStudy) => caseStudy.relatedServiceSlug === service.slug);

  return (
    <>
      <Hero
        eyebrow="Service preview"
        title={service.title}
        description={service.introduction}
        actions={[{ href: "/contact", label: "Discuss this service" }]}
        visual={<PreviewVisual label={service.visualLabel} tone="plum" ratio="hero" />}
        compact
      />
      <Section>
        <div className="grid gap-10 desktop:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.65fr)] desktop:gap-16">
          <div className="max-w-[720px]">
            <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Overview</p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-primary">Designed for a clear next step.</h2>
            <p className="mt-5 text-lg leading-relaxed text-secondary">{service.detail}</p>
          </div>
          <aside className="rounded-xl border border-border bg-surface-subtle p-6">
            <h2 className="font-serif text-2xl font-bold text-primary">Illustrative focus areas</h2>
            <ul className="mt-5 space-y-3">
              {service.focusAreas.map((focusArea) => (
                <li key={focusArea} className="border-l-2 border-brand-700 pl-4 text-secondary">{focusArea}</li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      {relatedCaseStudies.length ? (
        <Section tone="subtle">
          <SectionHeading eyebrow="Related case studies" title="See the story behind the work." description="These fictionalised previews show how approved completed-work examples can be connected to the relevant service." />
          <div className="mt-10"><ProjectGrid caseStudies={relatedCaseStudies} /></div>
        </Section>
      ) : null}
      <CTASection title="Have a related question?" description="Use the contact preview to see the intended enquiry path. No information is sent or stored in this phase." actionLabel="Contact Collcat" actionHref="/contact" />
    </>
  );
}
