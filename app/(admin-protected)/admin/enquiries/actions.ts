"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { EnquiryStatus } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type EnquiryStatusState = { error?: string };
export type DeleteEnquiryState = { error?: string };

export async function updateEnquiryStatus(_previousState: EnquiryStatusState, formData: FormData): Promise<EnquiryStatusState> {
  const idValue = formData.get("id");
  const statusFormValue = formData.get("status");
  const id = typeof idValue === "string" ? idValue : "";
  const statusValue = typeof statusFormValue === "string" ? statusFormValue : "";
  await requireAdministrator(`/admin/enquiries/${id}`);

  if (!id || !["new", "in_review", "closed"].includes(statusValue)) {
    return { error: "Choose a valid enquiry status." };
  }

  const status = statusValue as EnquiryStatus;
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ closed_at: status === "closed" ? new Date().toISOString() : null, status })
    .eq("id", id);

  if (error) return { error: "The enquiry status could not be updated." };
  redirect(`/admin/enquiries/${id}`);
}

export async function deleteEnquiry(_previousState: DeleteEnquiryState, formData: FormData): Promise<DeleteEnquiryState> {
  const idValue = formData.get("id");
  const id = typeof idValue === "string" ? idValue : "";
  await requireAdministrator("/admin/enquiries");
  if (!id || formData.get("confirmDelete") !== "confirmed") return { error: "Confirm that you want to permanently delete this enquiry." };
  const supabase = await createServerSupabaseClient();
  const { data: current, error: currentError } = await supabase.from("enquiries").select("first_name, last_name").eq("id", id).maybeSingle();
  if (currentError || !current) return { error: "The enquiry record is unavailable." };
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) return { error: "The enquiry could not be deleted." };
  revalidatePath("/admin/enquiries");
  redirect(`/admin/enquiries?deleted=${encodeURIComponent(`${current.first_name} ${current.last_name}`)}`);
}
