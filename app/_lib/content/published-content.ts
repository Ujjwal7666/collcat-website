import "server-only";

import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export async function getPublishedServices() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, slug, summary, primary_image_path, primary_image_alt, is_featured")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error) throw new Error("Unable to load published services.");

  return data;
}

export async function getPublishedCaseStudies() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("case_studies")
    .select("id, service_id, title, slug, summary, primary_image_path, primary_image_alt, is_featured")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error) throw new Error("Unable to load published case studies.");

  return data;
}
