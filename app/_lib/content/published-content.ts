import "server-only";

import { createServerSupabaseClient } from "@/app/_lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/app/_lib/supabase/service-role";

async function signedMediaUrl(path: string | null) {
  if (!path) return null;
  const storage = createServiceRoleSupabaseClient().storage.from("content-media");
  const { data, error } = await storage.createSignedUrl(path, 3600);
  return error ? null : data.signedUrl;
}

export async function getPublishedServices() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, slug, summary, primary_image_path, primary_image_alt, is_featured")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error) throw new Error("Unable to load published services.");

  return Promise.all(data.map(async (service) => {
    return { ...service, imageUrl: await signedMediaUrl(service.primary_image_path) };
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
  const { data: relatedCaseStudies, error: relatedError } = await supabase
    .from("case_studies")
    .select("id, title, slug, summary, primary_image_path, primary_image_alt")
    .eq("service_id", data.id)
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });
  if (relatedError) throw new Error("Unable to load related Case Studies.");

  return {
    ...data,
    imageUrl: await signedMediaUrl(data.primary_image_path),
    relatedCaseStudies: await Promise.all(relatedCaseStudies.map(async (caseStudy) => ({
      ...caseStudy,
      imageUrl: await signedMediaUrl(caseStudy.primary_image_path),
    }))),
  };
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

  const serviceIds = [...new Set(data.flatMap((caseStudy) => caseStudy.service_id ? [caseStudy.service_id] : []))];
  const { data: services, error: servicesError } = serviceIds.length
    ? await supabase.from("services").select("id, title, slug").in("id", serviceIds).eq("status", "published")
    : { data: [], error: null };
  if (servicesError) throw new Error("Unable to load related Services.");
  const servicesById = new Map(services.map((service) => [service.id, service]));

  return Promise.all(data.map(async (caseStudy) => ({
    ...caseStudy,
    imageUrl: await signedMediaUrl(caseStudy.primary_image_path),
    relatedService: caseStudy.service_id ? servicesById.get(caseStudy.service_id) ?? null : null,
  })));
}

export async function getPublishedCaseStudy(slug: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("case_studies")
    .select()
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error("Unable to load the published Case Study.");
  if (!data) return null;

  const { data: relatedService, error: serviceError } = data.service_id
    ? await supabase.from("services").select("id, title, slug").eq("id", data.service_id).eq("status", "published").maybeSingle()
    : { data: null, error: null };
  if (serviceError) throw new Error("Unable to load the related Service.");

  return { ...data, imageUrl: await signedMediaUrl(data.primary_image_path), relatedService };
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
