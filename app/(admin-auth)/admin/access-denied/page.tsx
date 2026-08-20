import { redirect } from "next/navigation";

import { signOutAdministrator } from "@/app/_lib/supabase/auth-actions";
import { getAdministratorAccess } from "@/app/_lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminAccessDeniedPage() {
  const access = await getAdministratorAccess();

  if (access.kind === "unauthenticated") redirect("/admin/login");
  if (access.kind === "administrator") redirect("/admin");

  return (
    <main className="flex min-h-screen items-center bg-surface-subtle px-5 py-10 tablet:px-8">
      <section className="mx-auto w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-raised tablet:p-8">
        <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Access denied</p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-[-0.02em] text-primary">This account cannot access administration.</h1>
        <p className="mt-4 leading-relaxed text-secondary">If you believe this is unexpected, contact the Collcat administrator. No protected information has been shown.</p>
        <form action={signOutAdministrator} className="mt-7">
          <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-700 px-5 py-2.5 text-sm font-semibold text-inverse transition-colors duration-200 ease-in-out hover:bg-brand-900">
            Sign out and use a different account
          </button>
        </form>
      </section>
    </main>
  );
}
