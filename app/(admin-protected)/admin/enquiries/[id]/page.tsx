import Link from "next/link";
import { notFound } from "next/navigation";

import { EnquiryStatusForm } from "@/app/(admin-protected)/admin/enquiries/_components/enquiry-status-form";
import { updateEnquiryStatus } from "@/app/(admin-protected)/admin/enquiries/actions";
import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getAdminEnquiry } from "@/app/_lib/admin/data";

export const dynamic = "force-dynamic";

export default async function AdminEnquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: enquiry, error } = await getAdminEnquiry(id);
  if (!error && !enquiry) notFound();

  return (
    <>
      <AdminPageHeader eyebrow="Private review" title="Enquiry" description="Inspect the submitted information and update only the approved handling status." />
      <p className="mt-6 text-sm text-secondary"><Link href="/admin/enquiries" className="underline underline-offset-4">Back to Enquiries</Link></p>
      {error || !enquiry ? <AdminUnavailable>{error ?? "Enquiry details are unavailable."}</AdminUnavailable> : (
        <div className="mt-8 max-w-3xl rounded-xl border border-border bg-surface p-6 tablet:p-8">
          <dl className="grid gap-5 tablet:grid-cols-2">
            <div><dt className="text-sm font-semibold text-secondary">First Name</dt><dd className="mt-1 text-primary">{enquiry.first_name}</dd></div>
            <div><dt className="text-sm font-semibold text-secondary">Last Name</dt><dd className="mt-1 text-primary">{enquiry.last_name}</dd></div>
            <div><dt className="text-sm font-semibold text-secondary">Email Address</dt><dd className="mt-1 text-primary">{enquiry.email}</dd></div>
            <div><dt className="text-sm font-semibold text-secondary">Title</dt><dd className="mt-1 text-primary">{enquiry.title}</dd></div>
            <div><dt className="text-sm font-semibold text-secondary">Company</dt><dd className="mt-1 text-primary">{enquiry.company}</dd></div>
            {enquiry.business_phone ? <div><dt className="text-sm font-semibold text-secondary">Business Phone</dt><dd className="mt-1 text-primary">{enquiry.business_phone}</dd></div> : null}
            {enquiry.country ? <div><dt className="text-sm font-semibold text-secondary">Country</dt><dd className="mt-1 text-primary">{enquiry.country}</dd></div> : null}
          </dl>
          {enquiry.questions_comments ? <div className="mt-7 border-t border-border pt-6"><p className="text-sm font-semibold text-secondary">Questions/Comments</p><p className="mt-2 whitespace-pre-wrap leading-relaxed text-primary">{enquiry.questions_comments}</p></div> : null}
          <EnquiryStatusForm id={enquiry.id} status={enquiry.status} action={updateEnquiryStatus} />
        </div>
      )}
    </>
  );
}
