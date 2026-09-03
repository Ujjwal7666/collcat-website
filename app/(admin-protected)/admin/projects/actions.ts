"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isOwnedManagedImagePath, managedImageFile, removeManagedImage, uploadManagedImage, validateManagedImage } from "@/app/_lib/media/managed-image";
import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type CaseStudyFormState = {
  error?: string;
  errors?: Partial<Record<"title" | "slug" | "summary" | "story" | "sortOrder" | "projectYear" | "primaryImage" | "primaryImageAlt", string>>;
};
export type DeleteCaseStudyState = { error?: string };

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  const value = text(formData, name);
  return value || null;
}

type CaseStudyMutation = Database["public"]["Tables"]["case_studies"]["Insert"];

function caseStudyPayload(formData: FormData): { data?: CaseStudyMutation; image?: File | null; imageAlt?: string | null; state?: CaseStudyFormState } {
  const title = text(formData, "title");
  const slug = text(formData, "slug");
  const summary = text(formData, "summary");
  const story = text(formData, "story");
  const sortOrder = Number(text(formData, "sortOrder"));
  const yearValue = text(formData, "projectYear");
  const projectYear = yearValue ? Number(yearValue) : null;
  const image = managedImageFile(formData);
  const imageAlt = optionalText(formData, "primaryImageAlt");
  const errors: NonNullable<CaseStudyFormState["errors"]> = {};

  if (!title) errors.title = "Enter a Case Study title.";
  if (!slug) errors.slug = "Enter a URL slug.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lowercase letters, numbers, and single hyphens only.";
  if (!summary) errors.summary = "Enter a short listing summary.";
  if (!story) errors.story = "Enter the main Case Study story.";
  if (!Number.isInteger(sortOrder) || sortOrder < 0) errors.sortOrder = "Enter a whole number of zero or higher.";
  if (yearValue && (!Number.isInteger(projectYear) || projectYear! < 1900 || projectYear! > 2100)) errors.projectYear = "Enter a year between 1900 and 2100.";
  if (image && !imageAlt) errors.primaryImageAlt = "Describe the image for visitors who cannot see it.";
  if (Object.keys(errors).length) return { state: { errors } };

  const status: ContentStatus = text(formData, "status") === "published" ? "published" : "draft";
  return {
    data: {
      approach: optionalText(formData, "approach"),
      challenge: optionalText(formData, "challenge"),
      client_context: optionalText(formData, "clientContext"),
      client_name: optionalText(formData, "clientName"),
      is_featured: formData.get("isFeatured") === "on",
      outcome: optionalText(formData, "outcome"),
      project_year: projectYear,
      published_at: status === "published" ? new Date().toISOString() : null,
      seo_description: optionalText(formData, "seoDescription"),
      seo_title: optionalText(formData, "seoTitle"),
      service_id: optionalText(formData, "serviceId"),
      slug,
      sort_order: sortOrder,
      status,
      story,
      summary,
      title,
    }, image, imageAlt,
  };
}

function revalidateCaseStudyPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  if (slug) revalidatePath(`/projects/${slug}`);
}

export async function createCaseStudy(_previousState: CaseStudyFormState, formData: FormData): Promise<CaseStudyFormState> {
  await requireAdministrator("/admin/projects/new");
  const payload = caseStudyPayload(formData);
  if (payload.state) return payload.state;
  if (payload.image) {
    const imageError = await validateManagedImage(payload.image);
    if (imageError) return { errors: { primaryImage: imageError } };
  }

  const supabase = await createServerSupabaseClient();
  const id = randomUUID();
  let imagePath: string | null = null;
  if (payload.image) {
    const upload = await uploadManagedImage("case-studies", id, payload.image);
    if (upload.error) return { error: "The primary image could not be uploaded." };
    imagePath = upload.path;
  }
  const { error } = await supabase.from("case_studies").insert({ ...payload.data!, id, primary_image_path: imagePath, primary_image_alt: imagePath ? payload.imageAlt : null });
  if (error) {
    if (imagePath) await removeManagedImage(imagePath);
    return { error: "The Case Study could not be saved. Check that its URL slug is unique." };
  }

  revalidateCaseStudyPages(payload.data!.slug);
  redirect("/admin/projects");
}

export async function updateCaseStudy(_previousState: CaseStudyFormState, formData: FormData): Promise<CaseStudyFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/projects/${id}`);
  const payload = caseStudyPayload(formData);
  if (payload.state) return payload.state;
  if (!id) return { error: "The Case Study record is unavailable." };
  if (payload.image) {
    const imageError = await validateManagedImage(payload.image);
    if (imageError) return { errors: { primaryImage: imageError } };
  }

  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("case_studies").select("slug, primary_image_path, primary_image_alt").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The Case Study record is unavailable." };

  let imagePath = current.primary_image_path;
  if (payload.image) {
    const upload = await uploadManagedImage("case-studies", id, payload.image);
    if (upload.error) return { error: "The new primary image could not be uploaded." };
    imagePath = upload.path;
  } else if (formData.get("removePrimaryImage") === "on") imagePath = null;

  const imageAlt = imagePath ? payload.imageAlt : null;
  if (imagePath && !imageAlt) {
    if (imagePath !== current.primary_image_path) await removeManagedImage(imagePath);
    return { errors: { primaryImageAlt: "Describe the image for visitors who cannot see it." } };
  }

  const { error } = await supabase.from("case_studies").update({ ...payload.data!, primary_image_path: imagePath, primary_image_alt: imageAlt }).eq("id", id);
  if (error) {
    if (imagePath && imagePath !== current.primary_image_path) await removeManagedImage(imagePath);
    return { error: "The Case Study could not be updated. Check that its URL slug is unique." };
  }
  if (current.primary_image_path && current.primary_image_path !== imagePath) await removeManagedImage(current.primary_image_path);

  revalidateCaseStudyPages(current.slug);
  revalidateCaseStudyPages(payload.data!.slug);
  redirect("/admin/projects");
}

export async function deleteCaseStudy(_previousState: DeleteCaseStudyState, formData: FormData): Promise<DeleteCaseStudyState> {
  const id = text(formData, "id");
  await requireAdministrator("/admin/projects");
  if (!id || formData.get("confirmDelete") !== "confirmed") return { error: "Confirm that you want to permanently delete this Case Study." };
  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("case_studies").select("title, slug, primary_image_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The Case Study record is unavailable." };
  const { error } = await supabase.from("case_studies").delete().eq("id", id);
  if (error) return { error: "The Case Study could not be deleted." };
  if (current.primary_image_path && isOwnedManagedImagePath("case-studies", id, current.primary_image_path)) await removeManagedImage(current.primary_image_path);
  revalidateCaseStudyPages(current.slug);
  revalidatePath("/services");
  redirect(`/admin/projects?deleted=${encodeURIComponent(current.title)}`);
}
