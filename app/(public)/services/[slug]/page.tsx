import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { MediaFrame } from "@/app/_components/media-frame";
import { ProjectGrid } from "@/app/_components/project-grid";
import { Section } from "@/app/_components/section";
import { SectionHeading } from "@/app/_components/section-heading";
import { getPublishedService } from "@/app/_lib/content/published-content";

type ServiceDetailPageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedService(slug);
  if (!service) notFound();
  return { title: service.seo_title ?? service.title, description: service.seo_description ?? service.summary };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = await getPublishedService(slug);
  if (!service) notFound();

  return (
    <>
      <Hero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        actions={[{ href: "/contact", label: "Discuss this service" }]}
        visual={<MediaFrame src={service.imageUrl ?? undefined} alt={service.primary_image_alt ?? ""} ratio="hero" priority />}
        compact
      />
      <Section className="py-6 tablet:py-8 desktop:py-8">
        <nav aria-label="Breadcrumb" className="text-sm text-secondary">
          <Link href="/" className="underline underline-offset-4">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/services" className="underline underline-offset-4">Services</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{service.title}</span>
        </nav>
      </Section>
      {service.service_approach_items.length ? (
        <Section>
          <SectionHeading eyebrow="Our Approach" title="A considered path from question to outcome." />
          <div className="mt-10 grid gap-4 tablet:grid-cols-2 tablet:gap-6">
            {service.service_approach_items.map((item, index) => (
              <article key={item.id} className="border-t-2 border-brand-700 pt-5">
                <p className="text-sm font-semibold text-brand-700">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-serif text-2xl font-bold text-primary">{item.title}</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-secondary">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}
      {service.service_offerings.length ? (
        <Section tone="subtle">
          <SectionHeading eyebrow="Our Services" title="Support shaped around the work required." />
          <div className="mt-10 grid gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-3">
            {service.service_offerings.map((item) => (
              <article key={item.id} className="rounded-xl border border-border bg-surface p-6">
                <h2 className="font-serif text-2xl font-bold text-primary">{item.title}</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-secondary">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}
      {service.client_commitment ? (
        <Section><div className="max-w-[720px]"><SectionHeading eyebrow="Client Commitment" title="A partnership grounded in clarity and trust." /><p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-secondary">{service.client_commitment}</p></div></Section>
      ) : null}
      {service.quality_assurance ? (
        <Section tone="subtle"><div className="max-w-[720px]"><SectionHeading eyebrow="Quality Assurance" title="Quality is built into how the work is delivered." /><p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-secondary">{service.quality_assurance}</p></div></Section>
      ) : null}
      {service.relatedCaseStudies.length ? (
        <Section>
          <SectionHeading eyebrow="Related Case Studies" title="See this capability in context." description="Published completed-work stories linked to this Service." />
          <div className="mt-10"><ProjectGrid caseStudies={service.relatedCaseStudies} /></div>
        </Section>
      ) : null}
      <CTASection title="Have a related question?" description="Tell Collcat what you are working through, and we can help identify the right starting point." actionLabel="Contact Collcat" actionHref="/contact" />
    </>
  );
}
