"use server";

import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type CaseStudyFormState = {
  error?: string;
  errors?: Partial<Record<"title" | "slug" | "summary" | "story" | "sortOrder" | "projectYear", string>>;
};

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  const value = text(formData, name);
  return value || null;
}

type CaseStudyMutation = Database["public"]["Tables"]["case_studies"]["Insert"];

function caseStudyPayload(formData: FormData): { data?: CaseStudyMutation; state?: CaseStudyFormState } {
  const title = text(formData, "title");
  const slug = text(formData, "slug");
  const summary = text(formData, "summary");
  const story = text(formData, "story");
  const sortOrder = Number(text(formData, "sortOrder"));
  const yearValue = text(formData, "projectYear");
  const projectYear = yearValue ? Number(yearValue) : null;
  const errors: NonNullable<CaseStudyFormState["errors"]> = {};

  if (!title) errors.title = "Enter a Case Study title.";
  if (!slug) errors.slug = "Enter a URL slug.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lowercase letters, numbers, and single hyphens only.";
  if (!summary) errors.summary = "Enter a short listing summary.";
  if (!story) errors.story = "Enter the main Case Study story.";
  if (!Number.isInteger(sortOrder) || sortOrder < 0) errors.sortOrder = "Enter a whole number of zero or higher.";
  if (yearValue && (!Number.isInteger(projectYear) || projectYear! < 1900 || projectYear! > 2100)) errors.projectYear = "Enter a year between 1900 and 2100.";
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
    },
  };
}

export async function createCaseStudy(_previousState: CaseStudyFormState, formData: FormData): Promise<CaseStudyFormState> {
  await requireAdministrator("/admin/projects/new");
  const payload = caseStudyPayload(formData);
  if (payload.state) return payload.state;

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("case_studies").insert(payload.data!);
  if (error) return { error: "The Case Study could not be saved. Check that its URL slug is unique." };

  redirect("/admin/projects");
}

export async function updateCaseStudy(_previousState: CaseStudyFormState, formData: FormData): Promise<CaseStudyFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/projects/${id}`);
  const payload = caseStudyPayload(formData);
  if (payload.state) return payload.state;
  if (!id) return { error: "The Case Study record is unavailable." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("case_studies").update(payload.data!).eq("id", id);
  if (error) return { error: "The Case Study could not be updated. Check that its URL slug is unique." };

  redirect("/admin/projects");
}
