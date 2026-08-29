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
  const { data, error } = await supabase
    .from("services")
    .select("*, service_approach_items(*), service_offerings(*)")
    .eq("id", id)
    .order("display_order", { referencedTable: "service_approach_items", ascending: true })
    .order("display_order", { referencedTable: "service_offerings", ascending: true })
    .maybeSingle();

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
    .select("id, first_name, last_name, email, company, status, submitted_at")
    .order("submitted_at", { ascending: false });

  return { data, error: error ? "Enquiries could not be loaded." : null };
}

export async function getAdminEnquiry(id: string) {
  await requireAdministrator(`/admin/enquiries/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("enquiries").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Enquiry details could not be loaded." : null };
}

export async function getAdminTeamMembers() {
  await requireAdministrator("/admin/team");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("team_members")
    .select("id, name, title, status, display_order, image_path, updated_at")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  return { data, error: error ? "Team members could not be loaded." : null };
}

export async function getAdminTeamMember(id: string) {
  await requireAdministrator(`/admin/team/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("team_members").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Team member details could not be loaded." : null };
}

export async function getAdminClients() {
  await requireAdministrator("/admin/clients");
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("clients")
    .select("id, name, status, display_order, logo_path, updated_at")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  return { data, error: error ? "Clients could not be loaded." : null };
}

export async function getAdminClient(id: string) {
  await requireAdministrator(`/admin/clients/${id}`);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("clients").select().eq("id", id).maybeSingle();

  return { data, error: error ? "Client details could not be loaded." : null };
}
