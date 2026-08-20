import { Card } from "@/app/_components/card";
import { MediaFrame } from "@/app/_components/media-frame";
import { TextLink } from "@/app/_components/text-link";

export type ProjectCardData = {
  title: string;
  summary: string;
  href: string;
  serviceName?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ProjectCard({
  title,
  summary,
  href,
  serviceName,
  imageSrc,
  imageAlt = "",
}: ProjectCardData) {
  return (
    <Card className="flex h-full flex-col transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-quiet">
      <MediaFrame src={imageSrc} alt={imageAlt} ratio="case-study" />
      <div className="flex flex-1 flex-col p-6">
        {serviceName ? <p className="text-sm font-semibold text-brand-700">{serviceName}</p> : null}
        <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-primary">{title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-secondary">{summary}</p>
        <TextLink href={href} className="mt-6 self-start">
          Read case study
        </TextLink>
      </div>
    </Card>
  );
}
