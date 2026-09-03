import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminDeleteAction } from "@/app/_components/admin-delete-action";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { Button } from "@/app/_components/button";
import { EmptyState } from "@/app/_components/empty-state";
import { StatusBadge } from "@/app/_components/status-badge";
import { getAdminServices } from "@/app/_lib/admin/data";
import { deleteService } from "@/app/(admin-protected)/admin/services/actions";
import { FeedbackMessage } from "@/app/_components/feedback-message";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { data: services, error } = await getAdminServices();
  const { deleted } = await searchParams;

  return (
    <>
      <AdminPageHeader eyebrow="Content management" title="Services" description="Create, organize, and publish the consultancy services shown on the public website." action={{ href: "/admin/services/new", label: "New Service" }} />
      {deleted ? <div className="mt-6"><FeedbackMessage tone="success" title="Service deleted">{deleted} was permanently deleted.</FeedbackMessage></div> : null}
      {error ? <AdminUnavailable>{error}</AdminUnavailable> : null}
      {!error && !services?.length ? <div className="mt-8"><EmptyState title="No Services yet" description="Create the first Service when its approved content is ready." action={<Button href="/admin/services/new">New Service</Button>} /></div> : null}
      {services?.length ? (
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border bg-surface-subtle text-secondary"><tr><th className="px-5 py-4 font-semibold">Service</th><th className="px-5 py-4 font-semibold">State</th><th className="px-5 py-4 font-semibold">Order</th><th className="px-5 py-4 font-semibold">Home</th><th className="px-5 py-4"><span className="sr-only">Edit</span></th></tr></thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-4"><p className="font-semibold text-primary">{service.title}</p><p className="mt-1 text-secondary">/{service.slug}</p></td>
                  <td className="px-5 py-4"><StatusBadge label={service.status === "published" ? "Published" : service.status === "archived" ? "Archived" : "Draft"} status={service.status === "published" ? "success" : service.status === "archived" ? "warning" : "neutral"} /></td>
                  <td className="px-5 py-4 text-secondary">{service.sort_order}</td>
                  <td className="px-5 py-4 text-secondary">{service.is_featured ? "Featured" : "—"}</td>
                  <td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={`/admin/services/${service.id}`} className="inline-flex min-h-11 items-center px-3 font-semibold text-brand-700 underline underline-offset-4">Edit</Link><AdminDeleteAction action={deleteService} id={service.id} label={service.title} subject="Service" /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}
