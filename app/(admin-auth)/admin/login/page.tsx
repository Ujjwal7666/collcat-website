import { redirect } from "next/navigation";

import { getAdministratorAccess, safeAdminReturnPath } from "@/app/_lib/supabase/admin";
import { LoginForm } from "@/app/(admin-auth)/admin/login/login-form";

export const dynamic = "force-dynamic";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const returnPath = safeAdminReturnPath(next);
  const access = await getAdministratorAccess();

  if (access.kind === "administrator") redirect(returnPath);
  if (access.kind === "unauthorized") redirect("/admin/access-denied");

  return (
    <main className="flex min-h-screen items-center bg-surface-subtle px-5 py-10 tablet:px-8">
      <section className="mx-auto w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-raised tablet:p-8">
        <p className="text-sm font-semibold tracking-[0.06em] text-brand-700 uppercase">Collcat administration</p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-[-0.02em] text-primary">Sign in</h1>
        <p className="mt-4 leading-relaxed text-secondary">Use an authorized administrator account to access Collcat’s content-management area.</p>
        <LoginForm returnPath={returnPath} />
      </section>
    </main>
  );
}
