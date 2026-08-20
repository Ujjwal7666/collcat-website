import { Card } from "@/app/_components/card";
import { MediaFrame } from "@/app/_components/media-frame";
import { TextLink } from "@/app/_components/text-link";

export type ServiceCardData = {
  title: string;
  summary: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ServiceCard({ title, summary, href, imageSrc, imageAlt = "" }: ServiceCardData) {
  return (
    <Card className="flex h-full flex-col transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-quiet">
      <MediaFrame src={imageSrc} alt={imageAlt} ratio="service" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-bold leading-tight text-primary">{title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-secondary">{summary}</p>
        <TextLink href={href} className="mt-6 self-start">
          Explore service
        </TextLink>
      </div>
    </Card>
  );
}
