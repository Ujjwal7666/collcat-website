import { EmptyState } from "@/app/_components/empty-state";
import { ProjectCard } from "@/app/_components/project-card";

type ProjectGridProps = {
  caseStudies: Array<{
    slug: string;
    title: string;
    summary: string;
    imageUrl?: string | null;
    primary_image_alt?: string | null;
    relatedService?: { title: string } | null;
  }>;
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
          serviceName={caseStudy.relatedService?.title}
          imageSrc={caseStudy.imageUrl ?? undefined}
          imageAlt={caseStudy.primary_image_alt ?? ""}
        />
      ))}
    </div>
  );
}
