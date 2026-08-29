import Link from "next/link";
import { notFound } from "next/navigation";

import { ClientForm } from "@/app/(admin-protected)/admin/clients/_components/client-form";
import { DeleteClientForm } from "@/app/(admin-protected)/admin/clients/_components/delete-client-form";
import { updateClient } from "@/app/(admin-protected)/admin/clients/actions";
import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { getAdminClient } from "@/app/_lib/admin/data";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function EditClientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: client, error } = await getAdminClient(id);
  if (!error && !client) notFound();
  let currentLogoUrl: string | null = null;
  if (client?.logo_path) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.storage.from("content-media").createSignedUrl(client.logo_path, 3600);
    currentLogoUrl = data?.signedUrl ?? null;
  }
  return <><AdminPageHeader eyebrow="Clients" title="Edit client" description="Update the client name, logo, ordering, and public visibility." /><p className="mt-6 text-sm text-secondary"><Link href="/admin/clients" className="underline underline-offset-4">Back to Clients</Link></p>{error || !client ? <AdminUnavailable>{error ?? "Client details are unavailable."}</AdminUnavailable> : <><ClientForm action={updateClient} submitLabel="Save changes" initialValues={{ id: client.id, name: client.name, displayOrder: client.display_order, status: client.status === "published" ? "published" : "draft", currentLogoUrl }} /><DeleteClientForm id={client.id} name={client.name} /></>}</>;
}
