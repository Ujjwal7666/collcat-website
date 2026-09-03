import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getServiceOptions } from "@/app/_lib/admin/data";
import { CaseStudyForm } from "@/app/(admin-protected)/admin/projects/_components/case-study-form";
import { createCaseStudy } from "@/app/(admin-protected)/admin/projects/actions";

export const dynamic = "force-dynamic";

export default async function NewCaseStudyPage() {
  const { data: services, error } = await getServiceOptions();
  return <><AdminPageHeader eyebrow="Case Studies" title="New Case Study" description="Add an approved completed-work story as a draft first, then publish it when ready." /><p className="mt-6 text-sm text-secondary"><Link href="/admin/projects" className="underline underline-offset-4">Back to Case Studies</Link></p>{error || !services ? <AdminUnavailable>{error ?? "Services are unavailable for selection."}</AdminUnavailable> : <CaseStudyForm action={createCaseStudy} submitLabel="Save Case Study" services={services} initialValues={{ title: "", slug: "", summary: "", story: "", challenge: "", approach: "", outcome: "", clientName: "", clientContext: "", projectYear: "", serviceId: "", status: "draft", sortOrder: 0, isFeatured: false, seoTitle: "", seoDescription: "", primaryImageAlt: "", currentImageUrl: null }} />}</>;
}
