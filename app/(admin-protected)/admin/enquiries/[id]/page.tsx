import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getAdminEnquiry } from "@/app/_lib/admin/data";
import { EnquiryStatusForm } from "@/app/(admin-protected)/admin/enquiries/_components/enquiry-status-form";
import { updateEnquiryStatus } from "@/app/(admin-protected)/admin/enquiries/actions";

export const dynamic = "force-dynamic";

export default async function AdminEnquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: enquiry, error } = await getAdminEnquiry(id);
  if (!error && !enquiry) notFound();
  return <><AdminPageHeader eyebrow="Private review" title="Enquiry" description="Inspect the submitted message and update only the approved handling status." /><p className="mt-6 text-sm text-secondary"><Link href="/admin/enquiries" className="underline underline-offset-4">Back to Enquiries</Link></p>{error || !enquiry ? <AdminUnavailable>{error ?? "Enquiry details are unavailable."}</AdminUnavailable> : <div className="mt-8 max-w-3xl rounded-xl border border-border bg-surface p-6 tablet:p-8"><dl className="grid gap-5 tablet:grid-cols-2"><div><dt className="text-sm font-semibold text-secondary">Name</dt><dd className="mt-1 text-primary">{enquiry.name}</dd></div><div><dt className="text-sm font-semibold text-secondary">Email</dt><dd className="mt-1 text-primary">{enquiry.email}</dd></div>{enquiry.organisation ? <div><dt className="text-sm font-semibold text-secondary">Organisation</dt><dd className="mt-1 text-primary">{enquiry.organisation}</dd></div> : null}{enquiry.telephone ? <div><dt className="text-sm font-semibold text-secondary">Telephone</dt><dd className="mt-1 text-primary">{enquiry.telephone}</dd></div> : null}</dl><div className="mt-7 border-t border-border pt-6"><p className="text-sm font-semibold text-secondary">Message</p><p className="mt-2 whitespace-pre-wrap leading-relaxed text-primary">{enquiry.message}</p></div><EnquiryStatusForm id={enquiry.id} status={enquiry.status} action={updateEnquiryStatus} /></div>}</>;
}
