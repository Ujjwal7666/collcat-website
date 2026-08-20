import type { Metadata } from "next";

import { mockServices } from "@/app/(public)/_lib/mock-content";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { Section } from "@/app/_components/section";
import { ServiceGrid } from "@/app/_components/service-grid";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Collcat’s consultancy service preview.",
};

export default function ServicesPage() {
  return (
    <>
      <Hero eyebrow="Services" title="Find the support that fits the question." description="This temporary catalogue demonstrates a clear route from broad consultancy areas to individual service detail. Final services and descriptions remain subject to approval." compact />
      <Section>
        <ServiceGrid services={mockServices} />
      </Section>
      <CTASection title="Not sure where to begin?" description="The contact preview gives visitors a simple path to start a conversation without forcing a service selection." actionLabel="Go to contact" actionHref="/contact" />
    </>
  );
}
