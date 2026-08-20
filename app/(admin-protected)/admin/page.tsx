import { requireAdministrator } from "@/app/_lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const administrator = await requireAdministrator("/admin");

  return (
    <section className="max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-quiet tablet:p-8">
      <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Administrator access</p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-[-0.02em] text-primary">Admin area secured</h1>
      <p className="mt-4 leading-relaxed text-secondary">
        Signed in{administrator.email ? ` as ${administrator.email}` : ""}. Content management will be introduced in the approved Admin CMS phase.
      </p>
    </section>
  );
}
