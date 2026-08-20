/**
 * Temporary UI-only fixtures for Phase 3C/3D.
 * These display models are deliberately small and are not a proposed database schema.
 * Replace them with approved, published content through the future data layer.
 */

export type MockService = {
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  detail: string;
  focusAreas: string[];
  visualLabel: string;
  featured?: boolean;
};

export type MockCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  story: string;
  challenge?: string;
  approach?: string;
  outcome?: string;
  relatedServiceSlug?: string;
  relatedServiceName?: string;
  visualLabel: string;
  featured?: boolean;
};

export const mockServices: MockService[] = [
  {
    slug: "investment-consultancy",
    title: "Investment consultancy",
    summary: "Illustrative advisory support for organisations evaluating investment opportunities.",
    introduction: "A temporary service preview showing how an approved offering can be introduced with clarity and context.",
    detail: "Final service scope, deliverables, and claims will be supplied and managed through the future content workflow.",
    focusAreas: ["Opportunity assessment", "Decision support", "Stakeholder alignment"],
    visualLabel: "Investment advisory preview",
    featured: true,
  },
  {
    slug: "management-consultancy",
    title: "Management consultancy",
    summary: "Illustrative support for teams navigating operational and organisational priorities.",
    introduction: "This demo service detail establishes a flexible editorial pattern without defining Collcat's final offer.",
    detail: "Approved content will describe the relevant work in plain language, with appropriate evidence and client permissions.",
    focusAreas: ["Operational review", "Planning support", "Change guidance"],
    visualLabel: "Management advisory preview",
    featured: true,
  },
  {
    slug: "information-technology",
    title: "Information technology",
    summary: "Illustrative technology consultancy content for a practical digital-workstream example.",
    introduction: "A concise service structure makes a complex subject easier to scan before a visitor decides to enquire.",
    detail: "The final content will be confirmed with Collcat and may include the appropriate technical capabilities and examples.",
    focusAreas: ["Digital assessment", "Implementation guidance", "Technology planning"],
    visualLabel: "Technology advisory preview",
  },
];

export const mockCaseStudies: MockCaseStudy[] = [
  {
    slug: "capital-planning-engagement",
    title: "Capital planning engagement",
    summary: "A fictionalised case-study preview demonstrating a structured investment-advisory narrative.",
    introduction: "This is demonstration content only. It shows how a completed engagement can be framed without publishing client-sensitive information.",
    story: "An organisation needed a clearer way to evaluate a potential capital decision. The final published version would describe only approved context.",
    challenge: "Aligning a complex decision across several stakeholders without overstating available evidence.",
    approach: "A focused review framework was used to make priorities and open questions visible.",
    outcome: "The detail structure is ready to present an approved outcome when one is available.",
    relatedServiceSlug: "investment-consultancy",
    relatedServiceName: "Investment consultancy",
    visualLabel: "Capital planning case-study preview",
    featured: true,
  },
  {
    slug: "operating-model-review",
    title: "Operating model review",
    summary: "A fictionalised example of a management-focused project story.",
    introduction: "This temporary record demonstrates the distinction between a service offering and evidence of completed work.",
    story: "A team wanted a shared view of its operating priorities before committing to its next programme of work.",
    challenge: "Creating a useful decision picture from diverse operational perspectives.",
    approach: "The engagement used a concise discovery and prioritisation process.",
    outcome: "Approved results and client attribution will replace this preview when available.",
    relatedServiceSlug: "management-consultancy",
    relatedServiceName: "Management consultancy",
    visualLabel: "Operating model case-study preview",
    featured: true,
  },
  {
    slug: "digital-readiness-preview",
    title: "Digital readiness preview",
    summary: "A fictionalised technology consultancy example for the future case-study collection.",
    introduction: "This temporary case study demonstrates a clear challenge, approach, and outcome hierarchy.",
    story: "The project context is a placeholder until Collcat approves a publishable story and relevant media.",
    relatedServiceSlug: "information-technology",
    relatedServiceName: "Information technology",
    visualLabel: "Digital readiness case-study preview",
  },
];

export function getMockService(slug: string) {
  return mockServices.find((service) => service.slug === slug);
}

export function getMockCaseStudy(slug: string) {
  return mockCaseStudies.find((caseStudy) => caseStudy.slug === slug);
}
