import type { Metadata } from "next";

import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { Section } from "@/app/_components/section";
import { TeamGrid } from "@/app/_components/team-grid";
import { getPublishedTeamMembers } from "@/app/_lib/content/published-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Team / Partners",
  description: "Meet the published Team and Partner profiles at Collcat.",
};

export default async function TeamPage() {
  const members = await getPublishedTeamMembers();
  return (
    <>
      <Hero eyebrow="Team / Partners" title="People behind the perspective." description="Meet the published Collcat Team and Partner profiles." compact />
      <Section><TeamGrid members={members} /></Section>
      <CTASection title="Start a conversation with Collcat." description="Use the main contact route for new enquiries and general consultancy discussions." actionLabel="Contact Collcat" actionHref="/contact" />
    </>
  );
}
