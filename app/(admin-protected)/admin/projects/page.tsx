import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminDeleteAction } from "@/app/_components/admin-delete-action";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { Button } from "@/app/_components/button";
import { EmptyState } from "@/app/_components/empty-state";
import { StatusBadge } from "@/app/_components/status-badge";
import { getAdminCaseStudies } from "@/app/_lib/admin/data";
import { deleteCaseStudy } from "@/app/(admin-protected)/admin/projects/actions";
import { FeedbackMessage } from "@/app/_components/feedback-message";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { data: caseStudies, error } = await getAdminCaseStudies();
  const { deleted } = await searchParams;
  return (
    <>
      <AdminPageHeader eyebrow="Content management" title="Case Studies" description="Manage completed-work stories separately from the Services catalogue." action={{ href: "/admin/projects/new", label: "New Case Study" }} />
      {deleted ? <div className="mt-6"><FeedbackMessage tone="success" title="Case Study deleted">{deleted} was permanently deleted.</FeedbackMessage></div> : null}
      {error ? <AdminUnavailable>{error}</AdminUnavailable> : null}
      {!error && !caseStudies?.length ? <div className="mt-8"><EmptyState title="No Case Studies yet" description="Create the first approved completed-work story when it is ready." action={<Button href="/admin/projects/new">New Case Study</Button>} /></div> : null}
      {caseStudies?.length ? <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-b border-border bg-surface-subtle text-secondary"><tr><th className="px-5 py-4 font-semibold">Case Study</th><th className="px-5 py-4 font-semibold">State</th><th className="px-5 py-4 font-semibold">Order</th><th className="px-5 py-4 font-semibold">Home</th><th className="px-5 py-4"><span className="sr-only">Actions</span></th></tr></thead><tbody>{caseStudies.map((caseStudy) => <tr key={caseStudy.id} className="border-b border-border last:border-0"><td className="px-5 py-4"><p className="font-semibold text-primary">{caseStudy.title}</p><p className="mt-1 text-secondary">/{caseStudy.slug}</p></td><td className="px-5 py-4"><StatusBadge label={caseStudy.status === "published" ? "Published" : caseStudy.status === "archived" ? "Archived" : "Draft"} status={caseStudy.status === "published" ? "success" : caseStudy.status === "archived" ? "warning" : "neutral"} /></td><td className="px-5 py-4 text-secondary">{caseStudy.sort_order}</td><td className="px-5 py-4 text-secondary">{caseStudy.is_featured ? "Featured" : "—"}</td><td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={`/admin/projects/${caseStudy.id}`} className="inline-flex min-h-11 items-center px-3 font-semibold text-brand-700 underline underline-offset-4">Edit</Link><AdminDeleteAction action={deleteCaseStudy} id={caseStudy.id} label={caseStudy.title} subject="Case Study" /></div></td></tr>)}</tbody></table></div> : null}
    </>
  );
}
