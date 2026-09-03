import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminDeleteAction } from "@/app/_components/admin-delete-action";
import { deleteEnquiry } from "@/app/(admin-protected)/admin/enquiries/actions";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { EmptyState } from "@/app/_components/empty-state";
import { StatusBadge } from "@/app/_components/status-badge";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { getAdminEnquiries } from "@/app/_lib/admin/data";

export const dynamic = "force-dynamic";

function label(status: "new" | "in_review" | "closed") {
  return status === "new" ? "New" : status === "in_review" ? "In review" : "Closed";
}

export default async function AdminEnquiriesPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { data: enquiries, error } = await getAdminEnquiries();
  const { deleted } = await searchParams;
  return (
    <>
      <AdminPageHeader eyebrow="Private review" title="Enquiries" description="Review private visitor enquiries and update their simple handling status. This is not a CRM." />
      {deleted ? <div className="mt-6"><FeedbackMessage tone="success" title="Enquiry deleted">{deleted} was permanently deleted.</FeedbackMessage></div> : null}
      {error ? <AdminUnavailable>{error}</AdminUnavailable> : null}
      {!error && !enquiries?.length ? <div className="mt-8"><EmptyState title="No enquiries yet" description="Submitted Contact Us enquiries will appear here for private administrator review." /></div> : null}
      {enquiries?.length ? (
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-border bg-surface-subtle text-secondary"><tr><th className="px-5 py-4 font-semibold">From</th><th className="px-5 py-4 font-semibold">Company</th><th className="px-5 py-4 font-semibold">Status</th><th className="px-5 py-4 font-semibold">Received</th><th className="px-5 py-4"><span className="sr-only">Inspect</span></th></tr></thead>
            <tbody>{enquiries.map((enquiry) => (
              <tr key={enquiry.id} className="border-b border-border last:border-0">
                <td className="px-5 py-4"><p className="font-semibold text-primary">{enquiry.first_name} {enquiry.last_name}</p><p className="mt-1 text-secondary">{enquiry.email}</p></td>
                <td className="px-5 py-4 text-secondary">{enquiry.company}</td>
                <td className="px-5 py-4"><StatusBadge label={label(enquiry.status)} status={enquiry.status === "new" ? "info" : enquiry.status === "in_review" ? "warning" : "success"} /></td>
                <td className="px-5 py-4 text-secondary">{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(enquiry.submitted_at))}</td>
                <td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={`/admin/enquiries/${enquiry.id}`} className="inline-flex min-h-11 items-center px-3 font-semibold text-brand-700 underline underline-offset-4">Inspect</Link><AdminDeleteAction action={deleteEnquiry} id={enquiry.id} label={`${enquiry.first_name} ${enquiry.last_name}`} subject="enquiry" /></div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}
