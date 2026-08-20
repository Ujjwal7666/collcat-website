"use server";

import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type ServiceFormState = {
  error?: string;
  errors?: Partial<Record<"title" | "slug" | "summary" | "description" | "sortOrder", string>>;
};

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  const value = text(formData, name);
  return value || null;
}

type ServiceMutation = Database["public"]["Tables"]["services"]["Insert"];

function servicePayload(formData: FormData): { data?: ServiceMutation; state?: ServiceFormState } {
  const title = text(formData, "title");
  const slug = text(formData, "slug");
  const summary = text(formData, "summary");
  const description = text(formData, "description");
  const sortOrderValue = text(formData, "sortOrder");
  const sortOrder = Number(sortOrderValue);
  const status = text(formData, "status");
  const errors: NonNullable<ServiceFormState["errors"]> = {};

  if (!title) errors.title = "Enter a Service title.";
  if (!slug) errors.slug = "Enter a URL slug.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lowercase letters, numbers, and single hyphens only.";
  if (!summary) errors.summary = "Enter a short listing summary.";
  if (!description) errors.description = "Enter the main Service description.";
  if (!Number.isInteger(sortOrder) || sortOrder < 0) errors.sortOrder = "Enter a whole number of zero or higher.";

  if (Object.keys(errors).length) return { state: { errors } };

  const publicationStatus: ContentStatus = status === "published" ? "published" : "draft";
  return {
    data: {
      description,
      is_featured: formData.get("isFeatured") === "on",
      published_at: publicationStatus === "published" ? new Date().toISOString() : null,
      seo_description: optionalText(formData, "seoDescription"),
      seo_title: optionalText(formData, "seoTitle"),
      slug,
      sort_order: sortOrder,
      status: publicationStatus,
      summary,
      title,
    },
  };
}

export async function createService(_previousState: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  await requireAdministrator("/admin/services/new");
  const payload = servicePayload(formData);
  if (payload.state) return payload.state;

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("services").insert(payload.data!);
  if (error) return { error: "The Service could not be saved. Check that the URL slug is unique." };

  redirect("/admin/services");
}

export async function updateService(_previousState: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/services/${id}`);
  const payload = servicePayload(formData);
  if (payload.state) return payload.state;
  if (!id) return { error: "The Service record is unavailable." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("services").update(payload.data!).eq("id", id);
  if (error) return { error: "The Service could not be updated. Check that the URL slug is unique." };

  redirect("/admin/services");
}
