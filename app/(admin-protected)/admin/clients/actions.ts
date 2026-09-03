"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const logoExtensions = new Map([["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"]]);
type ClientField = "name" | "displayOrder" | "logo";

export type ClientFormState = { error?: string; errors?: Partial<Record<ClientField, string>> };
export type DeleteClientState = { error?: string; warning?: string; deleted?: boolean };

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function logoFile(formData: FormData) {
  const value = formData.get("logo");
  return value instanceof File && value.size > 0 ? value : null;
}

type ClientMutation = Database["public"]["Tables"]["clients"]["Insert"];

function clientPayload(formData: FormData): { data?: ClientMutation; logo?: File | null; state?: ClientFormState } {
  const name = text(formData, "name");
  const displayOrder = Number(text(formData, "displayOrder"));
  const logo = logoFile(formData);
  const errors: NonNullable<ClientFormState["errors"]> = {};

  if (!name) errors.name = "Enter the client name.";
  else if (name.length > 200) errors.name = "Use 200 characters or fewer for the client name.";
  if (!Number.isInteger(displayOrder) || displayOrder < 0) errors.displayOrder = "Enter a whole number of zero or higher.";
  if (logo && !logoExtensions.has(logo.type)) errors.logo = "Choose a JPEG, PNG, or WebP logo.";
  if (logo && logo.size > MAX_LOGO_BYTES) errors.logo = "Choose a logo no larger than 5 MiB.";
  if (Object.keys(errors).length) return { state: { errors } };

  const status: ContentStatus = text(formData, "status") === "published" ? "published" : "draft";
  return { data: { display_order: displayOrder, name, status }, logo };
}

async function hasValidLogoSignature(logo: File) {
  const bytes = new Uint8Array(await logo.slice(0, 12).arrayBuffer());
  if (logo.type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (logo.type === "image/png") return bytes.slice(0, 8).every((byte, index) => byte === [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a][index]);
  return logo.type === "image/webp" && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
}

function logoPath(clientId: string, logo: File) {
  return `clients/${clientId}/logo/${randomUUID()}.${logoExtensions.get(logo.type)}`;
}

function isOwnedLogoPath(clientId: string, path: string) {
  return path.startsWith(`clients/${clientId}/logo/`);
}

async function uploadLogo(clientId: string, logo: File) {
  const supabase = await createServerSupabaseClient();
  const path = logoPath(clientId, logo);
  const { error } = await supabase.storage.from("content-media").upload(path, logo, { cacheControl: "3600", contentType: logo.type, upsert: false });
  return { path, error };
}

function revalidateClientPages() {
  revalidatePath("/");
  revalidatePath("/admin/clients");
}

export async function createClient(_previousState: ClientFormState, formData: FormData): Promise<ClientFormState> {
  await requireAdministrator("/admin/clients/new");
  const payload = clientPayload(formData);
  if (payload.state) return payload.state;
  if (payload.logo && !(await hasValidLogoSignature(payload.logo))) return { errors: { logo: "Choose a valid JPEG, PNG, or WebP image file." } };
  if (payload.data!.status === "published" && !payload.logo) return { errors: { logo: "Add a logo before publishing this client." } };

  const supabase = await createServerSupabaseClient();
  const id = randomUUID();
  let path: string | null = null;
  if (payload.logo) {
    const upload = await uploadLogo(id, payload.logo);
    if (upload.error) return { error: "The client logo could not be uploaded." };
    path = upload.path;
  }

  const { error } = await supabase.from("clients").insert({ ...payload.data!, id, logo_path: path });
  if (error) {
    if (path) await supabase.storage.from("content-media").remove([path]);
    return { error: "The client could not be saved." };
  }
  revalidateClientPages();
  redirect("/admin/clients");
}

export async function updateClient(_previousState: ClientFormState, formData: FormData): Promise<ClientFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/clients/${id}`);
  if (!id) return { error: "The client record is unavailable." };
  const payload = clientPayload(formData);
  if (payload.state) return payload.state;
  if (payload.logo && !(await hasValidLogoSignature(payload.logo))) return { errors: { logo: "Choose a valid JPEG, PNG, or WebP image file." } };

  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("clients").select("logo_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The client record is unavailable." };

  let path = current.logo_path;
  if (payload.logo) {
    const upload = await uploadLogo(id, payload.logo);
    if (upload.error) return { error: "The new client logo could not be uploaded." };
    path = upload.path;
  } else if (formData.get("removeLogo") === "on") path = null;

  if (payload.data!.status === "published" && !path) {
    if (path !== current.logo_path && path) await supabase.storage.from("content-media").remove([path]);
    return { errors: { logo: "Add a logo before publishing this client, or save it as a draft." } };
  }

  const { error } = await supabase.from("clients").update({ ...payload.data!, logo_path: path }).eq("id", id);
  if (error) {
    if (path && path !== current.logo_path) await supabase.storage.from("content-media").remove([path]);
    return { error: "The client could not be updated." };
  }
  if (current.logo_path && current.logo_path !== path) await supabase.storage.from("content-media").remove([current.logo_path]);
  revalidateClientPages();
  redirect("/admin/clients");
}

export async function deleteClient(_previousState: DeleteClientState, formData: FormData): Promise<DeleteClientState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/clients/${id}`);
  if (!id || !["on", "confirmed"].includes(String(formData.get("confirmDelete")))) return { error: "Confirm that you want to delete this client." };

  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("clients").select("logo_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The client record is unavailable." };
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) return { error: "The client could not be deleted." };
  revalidateClientPages();

  if (current.logo_path) {
    if (!isOwnedLogoPath(id, current.logo_path)) {
      return {
        deleted: true,
        warning: "The client was deleted, but the stored media reference was outside this record's managed path and was left untouched for safety.",
      };
    }

    const { error: storageError } = await supabase.storage.from("content-media").remove([current.logo_path]);
    if (storageError) {
      return {
        deleted: true,
        warning: "The client was deleted, but the private logo could not be removed. An administrator should retry Storage cleanup later.",
      };
    }
  }

  redirect(`/admin/clients?deleted=${encodeURIComponent("Client")}`);
}
