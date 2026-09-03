"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isOwnedManagedImagePath, managedImageFile, removeManagedImage, uploadManagedImage, validateManagedImage } from "@/app/_lib/media/managed-image";
import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database, Json } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type ServiceEditorItem = { id: string; title: string; description: string; displayOrder: number };
type ServiceField = "title" | "slug" | "summary" | "sortOrder" | "approachItems" | "offeringItems" | "primaryImage" | "primaryImageAlt";

export type ServiceFormState = { error?: string; errors?: Partial<Record<ServiceField, string>> };
export type DeleteServiceState = { error?: string };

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
type ValidatedService = { data: ServiceMutation; approachItems: ServiceEditorItem[]; offeringItems: ServiceEditorItem[]; image: File | null; imageAlt: string | null };

function servicePayload(formData: FormData): { payload?: ValidatedService; state?: ServiceFormState } {
  const title = text(formData, "title");
  const slug = text(formData, "slug");
  const summary = text(formData, "summary");
  const sortOrder = Number(text(formData, "sortOrder"));
  const status = text(formData, "status");
  const approachItems = parseItems(formData.get("approachItems"));
  const offeringItems = parseItems(formData.get("offeringItems"));
  const image = managedImageFile(formData);
  const imageAlt = optionalText(formData, "primaryImageAlt");
  const errors: NonNullable<ServiceFormState["errors"]> = {};

  if (!title) errors.title = "Enter a Service title.";
  if (!slug) errors.slug = "Enter a URL slug.";
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lowercase letters, numbers, and single hyphens only.";
  if (!summary) errors.summary = "Enter a short listing summary.";
  if (!Number.isInteger(sortOrder) || sortOrder < 0) errors.sortOrder = "Enter a whole number of zero or higher.";
  if (!approachItems || approachItems.some((item) => !item.title || !item.description)) errors.approachItems = "Every Approach item needs a title, description, and valid order.";
  if (!offeringItems || offeringItems.some((item) => !item.title || !item.description)) errors.offeringItems = "Every Offering needs a title, description, and valid order.";
  if (image && !imageAlt) errors.primaryImageAlt = "Describe the image for visitors who cannot see it.";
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
      image,
      imageAlt,
    },
  };
}

function revalidateServicePages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/services");
  if (slug) revalidatePath(`/services/${slug}`);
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
  if (result.payload!.image) {
    const imageError = await validateManagedImage(result.payload!.image);
    if (imageError) return { errors: { primaryImage: imageError } };
  }
  const supabase = await createServerSupabaseClient();
  const id = randomUUID();
  let imagePath: string | null = null;
  if (result.payload!.image) {
    const upload = await uploadManagedImage("services", id, result.payload!.image);
    if (upload.error) return { error: "The primary image could not be uploaded." };
    imagePath = upload.path;
  }
  const { data: service, error } = await supabase.from("services").insert({ ...result.payload!.data, id, primary_image_path: imagePath, primary_image_alt: imagePath ? result.payload!.imageAlt : null }).select("id").single();
  if (error) {
    if (imagePath) await removeManagedImage(imagePath);
    return { error: "The Service could not be saved. Check that the URL slug is unique." };
  }
  const { error: itemError } = await replaceItems(service.id, result.payload!);
  if (itemError) {
    await supabase.from("services").delete().eq("id", service.id);
    if (imagePath) await removeManagedImage(imagePath);
    return { error: "The Service items could not be saved. No Service was created." };
  }
  revalidateServicePages(result.payload!.data.slug);
  redirect("/admin/services");
}

export async function updateService(_previousState: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/services/${id}`);
  const result = servicePayload(formData);
  if (result.state) return result.state;
  if (!id) return { error: "The Service record is unavailable." };
  if (result.payload!.image) {
    const imageError = await validateManagedImage(result.payload!.image);
    if (imageError) return { errors: { primaryImage: imageError } };
  }
  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("services").select("slug, primary_image_path, primary_image_alt").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The Service record is unavailable." };

  let imagePath = current.primary_image_path;
  if (result.payload!.image) {
    const upload = await uploadManagedImage("services", id, result.payload!.image);
    if (upload.error) return { error: "The new primary image could not be uploaded." };
    imagePath = upload.path;
  } else if (formData.get("removePrimaryImage") === "on") imagePath = null;

  const imageAlt = imagePath ? result.payload!.imageAlt : null;
  if (imagePath && !imageAlt) {
    if (imagePath !== current.primary_image_path) await removeManagedImage(imagePath);
    return { errors: { primaryImageAlt: "Describe the image for visitors who cannot see it." } };
  }

  const { error } = await supabase.from("services").update({ ...result.payload!.data, primary_image_path: imagePath, primary_image_alt: imageAlt }).eq("id", id);
  if (error) {
    if (imagePath && imagePath !== current.primary_image_path) await removeManagedImage(imagePath);
    return { error: "The Service could not be updated. Check that the URL slug is unique." };
  }
  if (current.primary_image_path && current.primary_image_path !== imagePath) await removeManagedImage(current.primary_image_path);
  const { error: itemError } = await replaceItems(id, result.payload!);
  if (itemError) return { error: "The Service was updated, but its repeatable items could not be saved. Please try again." };
  revalidateServicePages(current.slug);
  revalidateServicePages(result.payload!.data.slug);
  redirect("/admin/services");
}

export async function deleteService(_previousState: DeleteServiceState, formData: FormData): Promise<DeleteServiceState> {
  const id = text(formData, "id");
  await requireAdministrator("/admin/services");
  if (!id || formData.get("confirmDelete") !== "confirmed") return { error: "Confirm that you want to permanently delete this Service." };
  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("services").select("title, slug, primary_image_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The Service record is unavailable." };
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) return { error: "The Service could not be deleted." };
  if (current.primary_image_path && isOwnedManagedImagePath("services", id, current.primary_image_path)) await removeManagedImage(current.primary_image_path);
  revalidateServicePages(current.slug);
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  redirect(`/admin/services?deleted=${encodeURIComponent(current.title)}`);
}
