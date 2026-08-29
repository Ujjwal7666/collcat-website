import { EmptyState } from "@/app/_components/empty-state";
import { ServiceCard } from "@/app/_components/service-card";

type ServiceGridProps = {
  services: Array<{ slug: string; title: string; summary: string; imageUrl?: string | null; primary_image_alt?: string | null }>;
};

export function ServiceGrid({ services }: ServiceGridProps) {
  if (!services.length) {
    return <EmptyState title="Services are being prepared" description="Approved service information will appear here once it is ready to publish." />;
  }

  return (
    <div className="grid gap-4 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-3 desktop:gap-8">
      {services.map((service) => (
        <ServiceCard key={service.slug} title={service.title} summary={service.summary} href={`/services/${service.slug}`} imageSrc={service.imageUrl ?? undefined} imageAlt={service.primary_image_alt ?? ""} />
      ))}
    </div>
  );
}
