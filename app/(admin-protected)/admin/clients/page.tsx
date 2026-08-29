import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { Button } from "@/app/_components/button";
import { EmptyState } from "@/app/_components/empty-state";
import { StatusBadge } from "@/app/_components/status-badge";
import { getAdminClients } from "@/app/_lib/admin/data";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const { data: clients, error } = await getAdminClients();
  return <><AdminPageHeader eyebrow="Content management" title="Clients" description="Manage client names, logos, order, and Home-page visibility." action={{ href: "/admin/clients/new", label: "New client" }} />{error ? <AdminUnavailable>{error}</AdminUnavailable> : null}{!error && !clients?.length ? <div className="mt-8"><EmptyState title="No clients yet" description="Create the first client when its approved name and logo are ready." action={<Button href="/admin/clients/new">New client</Button>} /></div> : null}{clients?.length ? <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface"><table className="w-full min-w-[640px] text-left text-sm"><thead className="border-b border-border bg-surface-subtle text-secondary"><tr><th className="px-5 py-4 font-semibold">Client</th><th className="px-5 py-4 font-semibold">State</th><th className="px-5 py-4 font-semibold">Order</th><th className="px-5 py-4 font-semibold">Logo</th><th className="px-5 py-4"><span className="sr-only">Edit</span></th></tr></thead><tbody>{clients.map((client) => <tr key={client.id} className="border-b border-border last:border-0"><td className="px-5 py-4 font-semibold text-primary">{client.name}</td><td className="px-5 py-4"><StatusBadge label={client.status === "published" ? "Published" : client.status === "archived" ? "Archived" : "Draft"} status={client.status === "published" ? "success" : client.status === "archived" ? "warning" : "neutral"} /></td><td className="px-5 py-4 text-secondary">{client.display_order}</td><td className="px-5 py-4 text-secondary">{client.logo_path ? "Added" : "—"}</td><td className="px-5 py-4 text-right"><Link href={`/admin/clients/${client.id}`} className="font-semibold text-brand-700 underline underline-offset-4">Edit</Link></td></tr>)}</tbody></table></div> : null}</>;
}
