import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { ServiceForm } from "@/app/(admin-protected)/admin/services/_components/service-form";
import { createService } from "@/app/(admin-protected)/admin/services/actions";

export const dynamic = "force-dynamic";

export default function NewServicePage() {
  return (
    <>
      <AdminPageHeader eyebrow="Services" title="New Service" description="Add approved content as a draft first, then publish it when it is ready." />
      <p className="mt-6 text-sm text-secondary"><Link href="/admin/services" className="underline underline-offset-4">Back to Services</Link></p>
      <ServiceForm action={createService} submitLabel="Save Service" initialValues={{ title: "", slug: "", summary: "", clientCommitment: "", qualityAssurance: "", status: "draft", sortOrder: 0, isFeatured: false, seoTitle: "", seoDescription: "", approachItems: [], offeringItems: [], primaryImageAlt: "", currentImageUrl: null }} />
    </>
  );
}
