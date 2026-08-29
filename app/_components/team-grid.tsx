import { EmptyState } from "@/app/_components/empty-state";
import { TeamMemberCard, type TeamMemberCardData } from "@/app/_components/team-member-card";

export function TeamGrid({ members }: { members: TeamMemberCardData[] }) {
  if (!members.length) {
    return <EmptyState title="Team profiles are being prepared" description="Approved Team and Partner profiles will appear here when they are ready to publish." />;
  }

  return (
    <div className="grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-8">
      {members.map((member) => <TeamMemberCard key={member.id} member={member} />)}
    </div>
  );
}
