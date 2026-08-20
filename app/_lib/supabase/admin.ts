import "server-only";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type CurrentAdministrator = {
  userId: string;
  email: string | null;
};

export type AdministratorAccess =
  | { kind: "administrator"; administrator: CurrentAdministrator }
  | { kind: "unauthenticated" }
  | { kind: "unauthorized" };

export function safeAdminReturnPath(returnPath: string | null | undefined) {
  return returnPath === "/admin" || returnPath?.startsWith("/admin/") ? returnPath : "/admin";
}

export async function getAdministratorAccess(): Promise<AdministratorAccess> {
  const supabase = await createServerSupabaseClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  const userId = claims?.sub;

  if (claimsError || !userId) return { kind: "unauthenticated" };

  const { data: membership, error: membershipError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (membershipError || !membership) return { kind: "unauthorized" };

  return {
    kind: "administrator",
    administrator: {
      email: typeof claims?.email === "string" ? claims.email : null,
      userId,
    },
  };
}

export async function getCurrentAdministrator(): Promise<CurrentAdministrator | null> {
  const access = await getAdministratorAccess();
  return access.kind === "administrator" ? access.administrator : null;
}

export async function requireAdministrator(returnPath = "/admin"): Promise<CurrentAdministrator> {
  const access = await getAdministratorAccess();

  if (access.kind === "unauthenticated") {
    redirect(`/admin/login?next=${encodeURIComponent(safeAdminReturnPath(returnPath))}`);
  }

  if (access.kind === "unauthorized") {
    redirect("/admin/access-denied");
  }

  return access.administrator;
}
