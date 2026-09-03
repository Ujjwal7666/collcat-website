import { Section } from "@/app/_components/section";

type CaseStudyStoryData = {
  story: string;
  challenge: string | null;
  approach: string | null;
  outcome: string | null;
};

export function CaseStudyStory({ caseStudy }: { caseStudy: CaseStudyStoryData }) {
  const sections = [
    { title: "Story", content: caseStudy.story },
    { title: "Challenge", content: caseStudy.challenge },
    { title: "Approach", content: caseStudy.approach },
    { title: "Outcome", content: caseStudy.outcome },
  ].filter((section): section is { title: string; content: string } => Boolean(section.content));

  return (
    <Section>
      <div className="grid gap-10 desktop:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] desktop:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Project story</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-primary">
            A clear narrative, without unverified claims.
          </h2>
        </div>
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h3 className="font-serif text-2xl font-bold leading-tight text-primary">{section.title}</h3>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-secondary">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}
