import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { Button } from "@/app/_components/button";
import { EmptyState } from "@/app/_components/empty-state";
import { StatusBadge } from "@/app/_components/status-badge";
import { getAdminTeamMembers } from "@/app/_lib/admin/data";

export const dynamic = "force-dynamic";

export default async function AdminTeamPage() {
  const { data: members, error } = await getAdminTeamMembers();
  return (
    <>
      <AdminPageHeader eyebrow="Content management" title="Team / Partners" description="Manage the people shown on the public Home and Team pages." action={{ href: "/admin/team/new", label: "New team member" }} />
      {error ? <AdminUnavailable>{error}</AdminUnavailable> : null}
      {!error && !members?.length ? <div className="mt-8"><EmptyState title="No team members yet" description="Create the first profile when its approved details and photo are ready." action={<Button href="/admin/team/new">New team member</Button>} /></div> : null}
      {members?.length ? (
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border bg-surface-subtle text-secondary"><tr><th className="px-5 py-4 font-semibold">Member</th><th className="px-5 py-4 font-semibold">State</th><th className="px-5 py-4 font-semibold">Order</th><th className="px-5 py-4 font-semibold">Photo</th><th className="px-5 py-4"><span className="sr-only">Edit</span></th></tr></thead>
            <tbody>{members.map((member) => (
              <tr key={member.id} className="border-b border-border last:border-0">
                <td className="px-5 py-4"><p className="font-semibold text-primary">{member.name}</p><p className="mt-1 text-secondary">{member.title}</p></td>
                <td className="px-5 py-4"><StatusBadge label={member.status === "published" ? "Published" : member.status === "archived" ? "Archived" : "Draft"} status={member.status === "published" ? "success" : member.status === "archived" ? "warning" : "neutral"} /></td>
                <td className="px-5 py-4 text-secondary">{member.display_order}</td>
                <td className="px-5 py-4 text-secondary">{member.image_path ? "Added" : "—"}</td>
                <td className="px-5 py-4 text-right"><Link href={`/admin/team/${member.id}`} className="font-semibold text-brand-700 underline underline-offset-4">Edit</Link></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}
