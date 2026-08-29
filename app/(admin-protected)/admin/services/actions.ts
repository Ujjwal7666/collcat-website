"use server";

import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database, Json } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type ServiceEditorItem = { id: string; title: string; description: string; displayOrder: number };
type ServiceField = "title" | "slug" | "summary" | "sortOrder" | "approachItems" | "offeringItems";

export type ServiceFormState = { error?: string; errors?: Partial<Record<ServiceField, string>> };

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  return text(formData, name) || null;
}

function parseItems(value: FormDataEntryValue | null): ServiceEditorItem[] | null {
  if (typeof value !== "string") return null;
  try {
    const items: unknown = JSON.parse(value);
    if (!Array.isArray(items)) return null;
    return items.map((item) => {
      if (!item || typeof item !== "object") throw new Error("Invalid item");
      const candidate = item as Partial<ServiceEditorItem>;
      if (typeof candidate.title !== "string" || typeof candidate.description !== "string") throw new Error("Invalid item");
      const displayOrder = Number(candidate.displayOrder);
      if (!Number.isInteger(displayOrder) || displayOrder < 0) throw new Error("Invalid order");
      return { id: typeof candidate.id === "string" ? candidate.id : "", title: candidate.title.trim(), description: candidate.description.trim(), displayOrder };
    });
  } catch {
    return null;
  }
}

type ServiceMutation = Database["public"]["Tables"]["services"]["Insert"];
type ValidatedService = { data: ServiceMutation; approachItems: ServiceEditorItem[]; offeringItems: ServiceEditorItem[] };

function servicePayload(formData: FormData): { payload?: ValidatedService; state?: ServiceFormState } {
  const title = text(formData, "title");
  const slug = text(formData, "slug");
  const summary = text(formData, "summary");
  const sortOrder = Number(text(formData, "sortOrder"));
  const status = text(formData, "status");
  const approachItems = parseItems(formData.get("approachItems"));
  const offeringItems = parseItems(formData.get("offeringItems"));
  const errors: NonNullable<ServiceFormState["errors"]> = {};

  if (!title) errors.title = "Enter a Service title.";
  if (!slug) errors.slug = "Enter a URL slug.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lowercase letters, numbers, and single hyphens only.";
  if (!summary) errors.summary = "Enter a short listing summary.";
  if (!Number.isInteger(sortOrder) || sortOrder < 0) errors.sortOrder = "Enter a whole number of zero or higher.";
  if (!approachItems || approachItems.some((item) => !item.title || !item.description)) errors.approachItems = "Every Approach item needs a title, description, and valid order.";
  if (!offeringItems || offeringItems.some((item) => !item.title || !item.description)) errors.offeringItems = "Every Offering needs a title, description, and valid order.";
  if (Object.keys(errors).length) return { state: { errors } };

  const publicationStatus: ContentStatus = status === "published" ? "published" : "draft";
  return {
    payload: {
      data: {
        client_commitment: optionalText(formData, "clientCommitment"),
        is_featured: formData.get("isFeatured") === "on",
        published_at: publicationStatus === "published" ? new Date().toISOString() : null,
        quality_assurance: optionalText(formData, "qualityAssurance"),
        seo_description: optionalText(formData, "seoDescription"),
        seo_title: optionalText(formData, "seoTitle"), slug, sort_order: sortOrder,
        status: publicationStatus, summary, title,
      },
      approachItems: approachItems!, offeringItems: offeringItems!,
    },
  };
}

function rpcItems(items: ServiceEditorItem[]): Json {
  return items.map(({ title, description, displayOrder }) => ({ title, description, display_order: displayOrder }));
}

async function replaceItems(serviceId: string, payload: ValidatedService) {
  const supabase = await createServerSupabaseClient();
  return supabase.rpc("replace_service_items", {
    target_service_id: serviceId,
    approach_items: rpcItems(payload.approachItems),
    offering_items: rpcItems(payload.offeringItems),
  });
}

export async function createService(_previousState: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  await requireAdministrator("/admin/services/new");
  const result = servicePayload(formData);
  if (result.state) return result.state;
  const supabase = await createServerSupabaseClient();
  const { data: service, error } = await supabase.from("services").insert(result.payload!.data).select("id").single();
  if (error) return { error: "The Service could not be saved. Check that the URL slug is unique." };
  const { error: itemError } = await replaceItems(service.id, result.payload!);
  if (itemError) {
    await supabase.from("services").delete().eq("id", service.id);
    return { error: "The Service items could not be saved. No Service was created." };
  }
  redirect("/admin/services");
}

export async function updateService(_previousState: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/services/${id}`);
  const result = servicePayload(formData);
  if (result.state) return result.state;
  if (!id) return { error: "The Service record is unavailable." };
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("services").update(result.payload!.data).eq("id", id);
  if (error) return { error: "The Service could not be updated. Check that the URL slug is unique." };
  const { error: itemError } = await replaceItems(id, result.payload!);
  if (itemError) return { error: "The Service was updated, but its repeatable items could not be saved. Please try again." };
  redirect("/admin/services");
}
