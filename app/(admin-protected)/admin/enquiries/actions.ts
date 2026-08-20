"use server";

import { redirect } from "next/navigation";

import { requireAdministrator } from "@/app/_lib/supabase/admin";
import type { EnquiryStatus } from "@/app/_lib/supabase/database.types";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type EnquiryStatusState = { error?: string };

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
