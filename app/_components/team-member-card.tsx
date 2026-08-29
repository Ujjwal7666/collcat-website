import Image from "next/image";

import { Card } from "@/app/_components/card";

export type TeamMemberCardData = {
  id: string;
  name: string;
  title: string;
  bio: string | null;
  imageUrl: string | null;
  linkedin_url: string | null;
  email: string | null;
  phone: string | null;
};

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function ContactAction({ href, label, symbol, external = false }: { href: string; label: string; symbol: string; external?: boolean }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="inline-flex size-11 items-center justify-center rounded-full border border-border-strong bg-surface text-sm font-bold text-brand-700 transition-colors hover:border-brand-700 hover:bg-brand-100 hover:text-brand-900"
    >
      <span aria-hidden="true">{symbol}</span>
    </a>
  );
}

export function TeamMemberCard({ member }: { member: TeamMemberCardData }) {
  return (
    <Card className="flex h-full flex-col shadow-quiet">
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-100">
        {member.imageUrl ? (
          <Image src={member.imageUrl} alt={`${member.name}, ${member.title}`} fill unoptimized sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center font-serif text-5xl font-bold text-brand-700" aria-hidden="true">{initials(member.name)}</div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-bold tracking-[-0.01em] text-primary">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-brand-700">{member.title}</p>
        {member.bio ? <p className="mt-4 flex-1 leading-relaxed text-secondary">{member.bio}</p> : <div className="flex-1" />}
        {member.linkedin_url || member.email || member.phone ? (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5" aria-label={`Contact ${member.name}`}>
            {member.linkedin_url ? <ContactAction href={member.linkedin_url} label={`View ${member.name} on LinkedIn`} symbol="in" external /> : null}
            {member.email ? <ContactAction href={`mailto:${member.email}`} label={`Email ${member.name}`} symbol="✉" /> : null}
            {member.phone ? <ContactAction href={`tel:${member.phone.replace(/[^+\d]/g, "")}`} label={`Call ${member.name}`} symbol="☎" /> : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
