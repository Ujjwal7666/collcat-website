import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getAdminService } from "@/app/_lib/admin/data";
import { createAdminMediaUrl } from "@/app/_lib/media/managed-image";
import { ServiceForm } from "@/app/(admin-protected)/admin/services/_components/service-form";
import { updateService } from "@/app/(admin-protected)/admin/services/actions";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: service, error } = await getAdminService(id);
  if (!error && !service) notFound();
  const currentImageUrl = service ? await createAdminMediaUrl(service.primary_image_path) : null;

  return (
    <>
      <AdminPageHeader eyebrow="Services" title="Edit Service" description="Update approved content, publication state, ordering, and optional search metadata." />
      <p className="mt-6 text-sm text-secondary"><Link href="/admin/services" className="underline underline-offset-4">Back to Services</Link></p>
      {error || !service ? <AdminUnavailable>{error ?? "Service details are unavailable."}</AdminUnavailable> : <ServiceForm action={updateService} submitLabel="Save changes" initialValues={{ id: service.id, title: service.title, slug: service.slug, summary: service.summary, clientCommitment: service.client_commitment ?? "", qualityAssurance: service.quality_assurance ?? "", status: service.status === "published" ? "published" : "draft", sortOrder: service.sort_order, isFeatured: service.is_featured, seoTitle: service.seo_title ?? "", seoDescription: service.seo_description ?? "", approachItems: service.service_approach_items.map((item) => ({ id: item.id, title: item.title, description: item.description, displayOrder: item.display_order })), offeringItems: service.service_offerings.map((item) => ({ id: item.id, title: item.title, description: item.description, displayOrder: item.display_order })), primaryImageAlt: service.primary_image_alt ?? "", currentImageUrl }} />}
    </>
  );
}
