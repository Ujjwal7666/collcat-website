import "server-only";

import { randomUUID } from "node:crypto";

import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export const MANAGED_IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";
export const MANAGED_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

const imageExtensions = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

export function managedImageFile(formData: FormData, fieldName = "primaryImage") {
  const value = formData.get(fieldName);
  return value instanceof File && value.size > 0 ? value : null;
}

export async function validateManagedImage(image: File) {
  if (!imageExtensions.has(image.type)) return "Choose a JPEG, PNG, or WebP image.";
  if (image.size > MANAGED_IMAGE_MAX_BYTES) return "Choose an image no larger than 5 MiB.";

  const bytes = new Uint8Array(await image.slice(0, 12).arrayBuffer());
  const valid = image.type === "image/jpeg"
    ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    : image.type === "image/png"
      ? bytes.slice(0, 8).every((byte, index) => byte === [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a][index])
      : String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";

  return valid ? null : "Choose a valid JPEG, PNG, or WebP image file.";
}

export async function uploadManagedImage(owner: "services" | "case-studies", ownerId: string, image: File) {
  const extension = imageExtensions.get(image.type);
  const path = `${owner}/${ownerId}/primary/${randomUUID()}.${extension}`;
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.storage.from("content-media").upload(path, image, {
    cacheControl: "3600",
    contentType: image.type,
    upsert: false,
  });
  return { path, error };
}

export async function removeManagedImage(path: string) {
  const supabase = await createServerSupabaseClient();
  return supabase.storage.from("content-media").remove([path]);
}

export function isOwnedManagedImagePath(owner: "services" | "case-studies", ownerId: string, path: string) {
  return path.startsWith(`${owner}/${ownerId}/primary/`);
}

export async function createAdminMediaUrl(path: string | null) {
  if (!path) return null;
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.storage.from("content-media").createSignedUrl(path, 3600);
  return error ? null : data.signedUrl;
}
