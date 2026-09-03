"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { ContentStatus, Database } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;
const profileImageExtensions = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

type TeamMemberField = "name" | "title" | "linkedinUrl" | "email" | "phone" | "displayOrder" | "image";

export type TeamMemberFormState = {
  error?: string;
  errors?: Partial<Record<TeamMemberField, string>>;
};

export type DeleteTeamMemberState = { error?: string; warning?: string; deleted?: boolean };

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: string) {
  return text(formData, name) || null;
}

function profileImage(formData: FormData) {
  const value = formData.get("image");
  return value instanceof File && value.size > 0 ? value : null;
}

type TeamMemberMutation = Database["public"]["Tables"]["team_members"]["Insert"];

function teamMemberPayload(formData: FormData): {
  data?: TeamMemberMutation;
  image?: File | null;
  state?: TeamMemberFormState;
} {
  const name = text(formData, "name");
  const title = text(formData, "title");
  let linkedinUrl = optionalText(formData, "linkedinUrl");
  const email = optionalText(formData, "email");
  const phone = optionalText(formData, "phone");
  const displayOrder = Number(text(formData, "displayOrder"));
  const image = profileImage(formData);
  const errors: NonNullable<TeamMemberFormState["errors"]> = {};

  if (!name) errors.name = "Enter the team member's full name.";
  if (!title) errors.title = "Enter the team member's position or title.";
  if (!Number.isInteger(displayOrder) || displayOrder < 0) errors.displayOrder = "Enter a whole number of zero or higher.";

  if (linkedinUrl) {
    try {
      const url = new URL(linkedinUrl);
      const isLinkedIn = url.protocol === "https:" && (url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com"));
      if (!isLinkedIn) errors.linkedinUrl = "Enter a full https://linkedin.com URL.";
      else linkedinUrl = url.toString();
    } catch {
      errors.linkedinUrl = "Enter a valid LinkedIn URL.";
    }
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter an email address in a valid format.";
  if (phone && !/^[+0-9().\-\s]{3,30}$/.test(phone)) errors.phone = "Enter a valid contact number.";
  if (image && !profileImageExtensions.has(image.type)) errors.image = "Choose a JPEG, PNG, or WebP image.";
  if (image && image.size > MAX_PROFILE_IMAGE_BYTES) errors.image = "Choose an image no larger than 5 MiB.";

  if (Object.keys(errors).length) return { state: { errors } };

  const status: ContentStatus = text(formData, "status") === "published" ? "published" : "draft";
  return {
    data: {
      bio: optionalText(formData, "bio"),
      display_order: displayOrder,
      email,
      linkedin_url: linkedinUrl,
      name,
      phone,
      status,
      title,
    },
    image,
  };
}

function profileImagePath(memberId: string, image: File) {
  return `team-members/${memberId}/profile/${randomUUID()}.${profileImageExtensions.get(image.type)}`;
}

function isOwnedProfileImagePath(memberId: string, path: string) {
  return path.startsWith(`team-members/${memberId}/profile/`);
}

async function hasValidProfileImageSignature(image: File) {
  const bytes = new Uint8Array(await image.slice(0, 12).arrayBuffer());
  if (image.type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (image.type === "image/png") return bytes.slice(0, 8).every((byte, index) => byte === [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a][index]);
  if (image.type === "image/webp") {
    return String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  }
  return false;
}

async function uploadProfileImage(memberId: string, image: File) {
  const supabase = await createServerSupabaseClient();
  const path = profileImagePath(memberId, image);
  const { error } = await supabase.storage.from("content-media").upload(path, image, {
    cacheControl: "3600",
    contentType: image.type,
    upsert: false,
  });
  return { path, error };
}

function revalidateTeamPages() {
  revalidatePath("/");
  revalidatePath("/team");
  revalidatePath("/admin/team");
}

export async function createTeamMember(_previousState: TeamMemberFormState, formData: FormData): Promise<TeamMemberFormState> {
  await requireAdministrator("/admin/team/new");
  const payload = teamMemberPayload(formData);
  if (payload.state) return payload.state;
  if (payload.image && !(await hasValidProfileImageSignature(payload.image))) {
    return { errors: { image: "Choose a valid JPEG, PNG, or WebP image file." } };
  }

  const supabase = await createServerSupabaseClient();
  const id = randomUUID();
  let imagePath: string | null = null;

  if (payload.image) {
    const upload = await uploadProfileImage(id, payload.image);
    if (upload.error) return { error: "The profile image could not be uploaded." };
    imagePath = upload.path;
  }

  const { error } = await supabase.from("team_members").insert({ ...payload.data!, id, image_path: imagePath });
  if (error) {
    if (imagePath) await supabase.storage.from("content-media").remove([imagePath]);
    return { error: "The team member could not be saved." };
  }

  revalidateTeamPages();
  redirect("/admin/team");
}

export async function updateTeamMember(_previousState: TeamMemberFormState, formData: FormData): Promise<TeamMemberFormState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/team/${id}`);
  if (!id) return { error: "The team member record is unavailable." };

  const payload = teamMemberPayload(formData);
  if (payload.state) return payload.state;
  if (payload.image && !(await hasValidProfileImageSignature(payload.image))) {
    return { errors: { image: "Choose a valid JPEG, PNG, or WebP image file." } };
  }

  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("team_members").select("image_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The team member record is unavailable." };

  let imagePath = current.image_path;
  if (payload.image) {
    const upload = await uploadProfileImage(id, payload.image);
    if (upload.error) return { error: "The new profile image could not be uploaded." };
    imagePath = upload.path;
  } else if (formData.get("removeImage") === "on") {
    imagePath = null;
  }

  const { error } = await supabase.from("team_members").update({ ...payload.data!, image_path: imagePath }).eq("id", id);
  if (error) {
    if (imagePath && imagePath !== current.image_path) await supabase.storage.from("content-media").remove([imagePath]);
    return { error: "The team member could not be updated." };
  }

  if (current.image_path && current.image_path !== imagePath) {
    await supabase.storage.from("content-media").remove([current.image_path]);
  }

  revalidateTeamPages();
  redirect("/admin/team");
}

export async function deleteTeamMember(_previousState: DeleteTeamMemberState, formData: FormData): Promise<DeleteTeamMemberState> {
  const id = text(formData, "id");
  await requireAdministrator(`/admin/team/${id}`);
  if (!id || !["on", "confirmed"].includes(String(formData.get("confirmDelete")))) return { error: "Confirm that you want to delete this team member." };

  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("team_members").select("image_path").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The team member record is unavailable." };

  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) return { error: "The team member could not be deleted." };

  revalidateTeamPages();

  if (current.image_path) {
    if (!isOwnedProfileImagePath(id, current.image_path)) {
      return {
        deleted: true,
        warning: "The team member was deleted, but the stored media reference was outside this record's managed path and was left untouched for safety.",
      };
    }

    const { error: storageError } = await supabase.storage.from("content-media").remove([current.image_path]);
    if (storageError) {
      return {
        deleted: true,
        warning: "The team member was deleted, but the private profile image could not be removed. An administrator should retry Storage cleanup later.",
      };
    }
  }

  redirect(`/admin/team?deleted=${encodeURIComponent("Team member")}`);
}
