import "server-only";

import { createServerSupabaseClient } from "@/app/_lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/app/_lib/supabase/service-role";

export async function getPublishedServices() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, slug, summary, primary_image_path, primary_image_alt, is_featured")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error) throw new Error("Unable to load published services.");

  const storage = createServiceRoleSupabaseClient().storage.from("content-media");
  return Promise.all(data.map(async (service) => {
    if (!service.primary_image_path) return { ...service, imageUrl: null };
    const { data: signed, error: signingError } = await storage.createSignedUrl(service.primary_image_path, 3600);
    return { ...service, imageUrl: signingError ? null : signed.signedUrl };
  }));
}

export async function getPublishedService(slug: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("services")
    .select("*, service_approach_items(*), service_offerings(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .order("display_order", { referencedTable: "service_approach_items", ascending: true })
    .order("created_at", { referencedTable: "service_approach_items", ascending: true })
    .order("display_order", { referencedTable: "service_offerings", ascending: true })
    .order("created_at", { referencedTable: "service_offerings", ascending: true })
    .maybeSingle();

  if (error) throw new Error("Unable to load the published Service.");
  if (!data) return null;
  if (!data.primary_image_path) return { ...data, imageUrl: null };

  const storage = createServiceRoleSupabaseClient().storage.from("content-media");
  const { data: signed, error: signingError } = await storage.createSignedUrl(data.primary_image_path, 3600);
  return { ...data, imageUrl: signingError ? null : signed.signedUrl };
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

export async function getPublishedTeamMembers() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("team_members")
    .select("id, name, title, bio, image_path, linkedin_url, email, phone, display_order")
    .eq("status", "published")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) throw new Error("Unable to load published team members.");

  const storage = createServiceRoleSupabaseClient().storage.from("content-media");
  return Promise.all(
    data.map(async (member) => {
      if (!member.image_path) return { ...member, imageUrl: null };
      const { data: signed, error: signingError } = await storage.createSignedUrl(member.image_path, 3600);
      return { ...member, imageUrl: signingError ? null : signed.signedUrl };
    }),
  );
}

export async function getPublishedClients() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("clients")
    .select("id, name, logo_path, display_order")
    .eq("status", "published")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) throw new Error("Unable to load published clients.");
  const storage = createServiceRoleSupabaseClient().storage.from("content-media");
  return Promise.all(data.map(async (client) => {
    if (!client.logo_path) return { ...client, logoUrl: null };
    const { data: signed, error: signingError } = await storage.createSignedUrl(client.logo_path, 3600);
    return { ...client, logoUrl: signingError ? null : signed.signedUrl };
  }));
}
