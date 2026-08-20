import "server-only";

import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/app/_lib/supabase/database.types";
import { getSupabasePublicConfiguration, getSupabaseServiceRoleKey } from "@/app/_lib/supabase/env";

/**
 * Reserved for narrowly justified server-only work: validated public enquiry
 * insertion and signed URLs for verified published content. Never import this
 * from a Client Component or use it for ordinary administrator mutations.
 */
export function createServiceRoleSupabaseClient() {
  const { url } = getSupabasePublicConfiguration();

  return createClient<Database>(url, getSupabaseServiceRoleKey(), {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
