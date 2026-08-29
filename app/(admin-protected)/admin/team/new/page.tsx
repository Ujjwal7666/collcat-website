import Link from "next/link";

import { AdminPageHeader } from "@/app/_components/admin-page-header";
import { TeamMemberForm } from "@/app/(admin-protected)/admin/team/_components/team-member-form";
import { createTeamMember } from "@/app/(admin-protected)/admin/team/actions";

export const dynamic = "force-dynamic";

export default function NewTeamMemberPage() {
  return (
    <>
      <AdminPageHeader eyebrow="Team / Partners" title="New team member" description="Add the profile as a draft, then publish it when the details and image are approved." />
      <p className="mt-6 text-sm text-secondary"><Link href="/admin/team" className="underline underline-offset-4">Back to Team / Partners</Link></p>
      <TeamMemberForm action={createTeamMember} submitLabel="Save team member" initialValues={{ name: "", title: "", bio: "", linkedinUrl: "", email: "", phone: "", displayOrder: 0, status: "draft" }} />
    </>
  );
}
