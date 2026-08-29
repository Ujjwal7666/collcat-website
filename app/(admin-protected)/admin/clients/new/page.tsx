import Link from "next/link";

import { ClientForm } from "@/app/(admin-protected)/admin/clients/_components/client-form";
import { createClient } from "@/app/(admin-protected)/admin/clients/actions";
import { AdminPageHeader } from "@/app/_components/admin-page-header";

export const dynamic = "force-dynamic";

export default function NewClientPage() {
  return <><AdminPageHeader eyebrow="Clients" title="New client" description="Add the client as a draft, then publish it when its logo is approved." /><p className="mt-6 text-sm text-secondary"><Link href="/admin/clients" className="underline underline-offset-4">Back to Clients</Link></p><ClientForm action={createClient} submitLabel="Save client" initialValues={{ name: "", displayOrder: 0, status: "draft" }} /></>;
}
