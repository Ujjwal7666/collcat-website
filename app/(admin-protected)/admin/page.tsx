import { requireAdministrator } from "@/app/_lib/supabase/admin";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const administrator = await requireAdministrator("/admin");

  return (
    <section>
      <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Administrator access</p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-[-0.02em] text-primary">Content administration</h1>
      <p className="mt-4 leading-relaxed text-secondary">
        Signed in{administrator.email ? ` as ${administrator.email}` : ""}. Choose a content area to manage approved website information.
      </p>
      <div className="mt-8 grid gap-5 tablet:grid-cols-2 desktop:grid-cols-5">
        {[
          { href: "/admin/services", label: "Services", description: "Manage the consultancy catalogue." },
          { href: "/admin/projects", label: "Case Studies", description: "Manage completed-work stories." },
          { href: "/admin/team", label: "Team / Partners", description: "Manage public people profiles." },
          { href: "/admin/clients", label: "Clients", description: "Manage published client logos." },
          { href: "/admin/enquiries", label: "Enquiries", description: "Review private visitor submissions." },
        ].map((area) => (
          <Link key={area.href} href={area.href} className="rounded-xl border border-border bg-surface p-5 shadow-quiet transition-colors hover:border-brand-700 hover:bg-brand-100">
            <h2 className="font-serif text-2xl font-bold text-primary">{area.label}</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">{area.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
