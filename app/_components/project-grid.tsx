import type { MockCaseStudy } from "@/app/(public)/_lib/mock-content";
import { EmptyState } from "@/app/_components/empty-state";
import { ProjectCard } from "@/app/_components/project-card";

type ProjectGridProps = {
  caseStudies: MockCaseStudy[];
};

export function ProjectGrid({ caseStudies }: ProjectGridProps) {
  if (!caseStudies.length) {
    return <EmptyState title="Case studies are being prepared" description="Approved examples of completed work will appear here when they are ready to publish." />;
  }

  return (
    <div className="grid gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-3 desktop:gap-8">
      {caseStudies.map((caseStudy) => (
        <ProjectCard
          key={caseStudy.slug}
          title={caseStudy.title}
          summary={caseStudy.summary}
          href={`/projects/${caseStudy.slug}`}
          serviceName={caseStudy.relatedServiceName}
        />
      ))}
    </div>
  );
}
