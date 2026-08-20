"use client";

import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Select } from "@/app/_components/form-controls";
import type { EnquiryStatusState } from "@/app/(admin-protected)/admin/enquiries/actions";

const initialEnquiryStatusState: EnquiryStatusState = {};

type EnquiryStatusFormProps = { id: string; status: "new" | "in_review" | "closed"; action: (state: EnquiryStatusState, formData: FormData) => Promise<EnquiryStatusState> };

export function EnquiryStatusForm({ id, status, action }: EnquiryStatusFormProps) {
  const [state, formAction, pending] = useActionState(action, initialEnquiryStatusState);
  return <form action={formAction} className="mt-8 max-w-sm space-y-5"><input type="hidden" name="id" value={id} /><FormField id="enquiry-status" label="Handling status"><Select id="enquiry-status" name="status" defaultValue={status}><option value="new">New</option><option value="in_review">In review</option><option value="closed">Closed</option></Select></FormField>{state.error ? <FeedbackMessage tone="error" title="Update unavailable">{state.error}</FeedbackMessage> : null}<Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save status"}</Button></form>;
}
