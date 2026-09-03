import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getAdminCaseStudy, getServiceOptions } from "@/app/_lib/admin/data";
import { createAdminMediaUrl } from "@/app/_lib/media/managed-image";
import { CaseStudyForm } from "@/app/(admin-protected)/admin/projects/_components/case-study-form";
import { updateCaseStudy } from "@/app/(admin-protected)/admin/projects/actions";

export const dynamic = "force-dynamic";

export default async function EditCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [{ data: caseStudy, error: caseStudyError }, { data: services, error: servicesError }] = await Promise.all([getAdminCaseStudy(id), getServiceOptions()]);
  if (!caseStudyError && !caseStudy) notFound();
  const error = caseStudyError ?? servicesError;
  const currentImageUrl = caseStudy ? await createAdminMediaUrl(caseStudy.primary_image_path) : null;

  return <><AdminPageHeader eyebrow="Case Studies" title="Edit Case Study" description="Update approved completed-work content, its optional Service relationship, publication, and ordering." /><p className="mt-6 text-sm text-secondary"><Link href="/admin/projects" className="underline underline-offset-4">Back to Case Studies</Link></p>{error || !caseStudy || !services ? <AdminUnavailable>{error ?? "Case Study details are unavailable."}</AdminUnavailable> : <CaseStudyForm action={updateCaseStudy} submitLabel="Save changes" services={services} initialValues={{ id: caseStudy.id, title: caseStudy.title, slug: caseStudy.slug, summary: caseStudy.summary, story: caseStudy.story, challenge: caseStudy.challenge ?? "", approach: caseStudy.approach ?? "", outcome: caseStudy.outcome ?? "", clientName: caseStudy.client_name ?? "", clientContext: caseStudy.client_context ?? "", projectYear: caseStudy.project_year?.toString() ?? "", serviceId: caseStudy.service_id ?? "", status: caseStudy.status === "published" ? "published" : "draft", sortOrder: caseStudy.sort_order, isFeatured: caseStudy.is_featured, seoTitle: caseStudy.seo_title ?? "", seoDescription: caseStudy.seo_description ?? "", primaryImageAlt: caseStudy.primary_image_alt ?? "", currentImageUrl }} />}</>;
}
