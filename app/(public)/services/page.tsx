import type { Metadata } from "next";

import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { Section } from "@/app/_components/section";
import { ServiceGrid } from "@/app/_components/service-grid";
import { getPublishedServices } from "@/app/_lib/content/published-content";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Collcat’s consultancy service preview.",
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await getPublishedServices();
  return (
    <>
      <Hero eyebrow="Services" title="Find the support that fits the question." description="This temporary catalogue demonstrates a clear route from broad consultancy areas to individual service detail. Final services and descriptions remain subject to approval." compact />
      <Section>
        <ServiceGrid services={services} />
      </Section>
      <CTASection title="Not sure where to begin?" description="The Contact Us form gives visitors a simple path to start a conversation without forcing a service selection." actionLabel="Go to contact" actionHref="/contact" />
    </>
  );
}
