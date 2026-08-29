import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { AdminUnavailable } from "@/app/_components/admin-unavailable";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";
import { getAdminTeamMember } from "@/app/_lib/admin/data";
import { DeleteTeamMemberForm } from "@/app/(admin-protected)/admin/team/_components/delete-team-member-form";
import { TeamMemberForm } from "@/app/(admin-protected)/admin/team/_components/team-member-form";
import { updateTeamMember } from "@/app/(admin-protected)/admin/team/actions";

export const dynamic = "force-dynamic";

export default async function EditTeamMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: member, error } = await getAdminTeamMember(id);
  if (!error && !member) notFound();

  let currentImageUrl: string | null = null;
  if (member?.image_path) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.storage.from("content-media").createSignedUrl(member.image_path, 3600);
    currentImageUrl = data?.signedUrl ?? null;
  }

  return (
    <>
      <AdminPageHeader eyebrow="Team / Partners" title="Edit team member" description="Update profile details, photo, ordering, and public visibility." />
      <p className="mt-6 text-sm text-secondary"><Link href="/admin/team" className="underline underline-offset-4">Back to Team / Partners</Link></p>
      {error || !member ? <AdminUnavailable>{error ?? "Team member details are unavailable."}</AdminUnavailable> : (
        <>
          <TeamMemberForm action={updateTeamMember} submitLabel="Save changes" initialValues={{ id: member.id, name: member.name, title: member.title, bio: member.bio ?? "", linkedinUrl: member.linkedin_url ?? "", email: member.email ?? "", phone: member.phone ?? "", displayOrder: member.display_order, status: member.status === "published" ? "published" : "draft", currentImageUrl }} />
          <DeleteTeamMemberForm id={member.id} name={member.name} />
        </>
      )}
    </>
  );
}
