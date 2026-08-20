import type { Metadata } from "next";

import { Button } from "@/app/_components/button";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { Section } from "@/app/_components/section";
import { SectionHeading } from "@/app/_components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Collcat’s consultancy website preview.",
};

export default function AboutPage() {
  return (
    <>
      <Hero eyebrow="About" title="A considered introduction to Collcat." description="The final company story, mission, and credentials are awaiting approval. This page establishes the intended structure without presenting unverified claims as fact." compact />
      <Section>
        <div className="grid gap-10 desktop:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] desktop:gap-16">
          <SectionHeading eyebrow="Company story" title="Built for clarity, not noise." />
          <div className="max-w-[720px] space-y-5 leading-relaxed text-secondary">
            <p>Collcat’s final narrative will describe the consultancy’s approved background, active disciplines, and the work it is best placed to support.</p>
            <p>Until that material is confirmed, this preview focuses on the experience: a clear path from understanding the offer to reviewing completed work and starting a conversation.</p>
          </div>
        </div>
      </Section>
      <Section tone="subtle">
        <div className="grid gap-6 tablet:grid-cols-2">
          <article className="rounded-xl border border-border bg-surface p-6 tablet:p-8">
            <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Mission</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-[-0.02em] text-primary">To be confirmed with approved company language.</h2>
            <p className="mt-4 leading-relaxed text-secondary">This area will hold the final mission statement when it is approved for publication.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-6 tablet:p-8">
            <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Vision</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-[-0.02em] text-primary">A future-facing statement, presented with restraint.</h2>
            <p className="mt-4 leading-relaxed text-secondary">The final vision and supporting credibility material will be inserted only when supplied and approved.</p>
          </article>
        </div>
      </Section>
      <CTASection title="Explore the service preview." description="See how the approved service catalogue will be structured for clear discovery and enquiry paths." actionLabel="View services" actionHref="/services" />
      <Section>
        <Button href="/contact" variant="tertiary">Start a conversation</Button>
      </Section>
    </>
  );
}
