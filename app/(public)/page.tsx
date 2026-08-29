import { mockCaseStudies } from "@/app/(public)/_lib/mock-content";
import { Button } from "@/app/_components/button";
import { ClientLogoGrid } from "@/app/_components/client-logo-grid";
import { CTASection } from "@/app/_components/cta-section";
import { Hero } from "@/app/_components/hero";
import { PreviewVisual } from "@/app/_components/preview-visual";
import { ProjectGrid } from "@/app/_components/project-grid";
import { Section } from "@/app/_components/section";
import { SectionHeading } from "@/app/_components/section-heading";
import { ServiceGrid } from "@/app/_components/service-grid";
import { TextLink } from "@/app/_components/text-link";
import { TeamGrid } from "@/app/_components/team-grid";
import { getPublishedClients, getPublishedServices, getPublishedTeamMembers } from "@/app/_lib/content/published-content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, teamMembers, clients] = await Promise.all([getPublishedServices(), getPublishedTeamMembers(), getPublishedClients()]);
  const featuredServices = services.filter((service) => service.is_featured);
  const featuredCaseStudies = mockCaseStudies.filter((caseStudy) => caseStudy.featured);

  return (
    <>
      <Hero
        eyebrow="Multidisciplinary consultancy"
        title="Clearer direction for complex decisions."
        description="Collcat is preparing a considered, client-focused view of its consultancy offer. This public preview demonstrates the future experience while final content is confirmed."
        actions={[
          { href: "/contact", label: "Start a conversation" },
          { href: "/services", label: "Explore services", variant: "secondary" },
        ]}
        visual={<PreviewVisual label="A considered partnership" tone="plum" ratio="hero" />}
      />

      <Section>
        <div className="grid gap-8 desktop:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] desktop:gap-16">
          <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">About Collcat</p>
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-primary">
              A professional foundation for the work ahead.
            </h2>
            <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-secondary">
              The final company story, capabilities, and credentials are being confirmed. This page structure is intentionally focused on helping visitors understand the offer, review relevant work, and make contact.
            </p>
            <TextLink href="/about" className="mt-6 inline-flex">
              Discover the Collcat approach
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="subtle">
        <div className="flex flex-col justify-between gap-6 tablet:flex-row tablet:items-end">
          <SectionHeading eyebrow="Services" title="Explore the consultancy offer." description="Illustrative service content is shown below while Collcat confirms the final catalogue." />
          <TextLink href="/services" className="shrink-0">
            View all services
          </TextLink>
        </div>
        <div className="mt-10">
          <ServiceGrid services={featuredServices} />
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-6 tablet:flex-row tablet:items-end">
          <SectionHeading eyebrow="Case studies" title="Completed work, clearly distinguished." description="These fictionalised preview stories demonstrate how approved case studies will provide practical evidence of Collcat’s work." />
          <TextLink href="/projects" className="shrink-0">
            View case studies
          </TextLink>
        </div>
        <div className="mt-10">
          <ProjectGrid caseStudies={featuredCaseStudies} />
        </div>
      </Section>

      <Section tone="subtle">
        <SectionHeading eyebrow="Why Collcat" title="A calmer, more useful path to the next step." />
        <div className="mt-10 grid gap-4 tablet:grid-cols-3 tablet:gap-6">
          {[
            ["01", "Clear context", "Information is organised so visitors can understand the relevant question before they enquire."],
            ["02", "Connected perspective", "The experience supports a multidisciplinary consultancy without turning every need into a separate journey."],
            ["03", "Responsible proof", "Case studies have space for approved evidence, context, and confidentiality-aware storytelling."],
          ].map(([number, title, description]) => (
            <article key={number} className="border-t-2 border-brand-700 pt-5">
              <p className="text-sm font-semibold text-brand-700">{number}</p>
              <h3 className="mt-4 font-serif text-2xl font-bold text-primary">{title}</h3>
              <p className="mt-3 leading-relaxed text-secondary">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Our Clients" title="Trusted by organisations navigating important work." description="A selection of approved client organisations." />
        <div className="mt-10"><ClientLogoGrid clients={clients} /></div>
      </Section>

      <Section tone="subtle">
        <div className="flex flex-col justify-between gap-6 tablet:flex-row tablet:items-end">
          <SectionHeading eyebrow="Team / Partners" title="Meet the people behind Collcat." description="Published profiles are managed by Collcat and shown in their approved order." />
          <TextLink href="/team" className="shrink-0">View the full team</TextLink>
        </div>
        <div className="mt-10"><TeamGrid members={teamMembers} /></div>
      </Section>

      <CTASection title="Ready to discuss a priority?" description="Share your question through the Contact Us form for private review by Collcat." actionLabel="Contact Collcat" actionHref="/contact" />

      <Section>
        <div className="rounded-xl border border-border bg-surface p-6 tablet:flex tablet:items-center tablet:justify-between tablet:gap-8 tablet:p-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Contact prompt</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-[-0.02em] text-primary">Find the right starting point.</h2>
            <p className="mt-3 max-w-[720px] leading-relaxed text-secondary">The Contact Us form provides a clear, secure starting point for a new enquiry.</p>
          </div>
          <Button href="/contact" className="mt-6 shrink-0 tablet:mt-0">Contact Us</Button>
        </div>
      </Section>
    </>
  );
}
