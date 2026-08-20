import "server-only";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export async function getAdminServices() {
  await requireAdministrator("/admin/services");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, slug, summary, status, sort_order, is_featured, updated_at")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  return { data, error: error ? "Services could not be loaded." : null };
}

export async function getAdminService(id: string) {
  await requireAdministrator(`/admin/services/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("services").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Service details could not be loaded." : null };
}

export async function getAdminCaseStudies() {
  await requireAdministrator("/admin/projects");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("case_studies")
    .select("id, title, slug, summary, status, sort_order, is_featured, service_id, updated_at")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  return { data, error: error ? "Case Studies could not be loaded." : null };
}

export async function getAdminCaseStudy(id: string) {
  await requireAdministrator(`/admin/projects/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("case_studies").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Case Study details could not be loaded." : null };
}

export async function getServiceOptions() {
  await requireAdministrator("/admin/projects");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("services").select("id, title, status").order("title", { ascending: true });

  return { data, error: error ? "Services could not be loaded for selection." : null };
}

export async function getAdminEnquiries() {
  await requireAdministrator("/admin/enquiries");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("enquiries")
    .select("id, name, email, status, submitted_at")
    .order("submitted_at", { ascending: false });

  return { data, error: error ? "Enquiries could not be loaded." : null };
}

export async function getAdminEnquiry(id: string) {
  await requireAdministrator(`/admin/enquiries/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("enquiries").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Enquiry details could not be loaded." : null };
}
