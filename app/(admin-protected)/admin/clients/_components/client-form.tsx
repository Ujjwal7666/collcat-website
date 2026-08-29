"use client";

import Image from "next/image";
import { useActionState } from "react";

import type { ClientFormState } from "@/app/(admin-protected)/admin/clients/actions";
import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Select } from "@/app/_components/form-controls";

const initialState: ClientFormState = {};

type ClientValues = { id?: string; name: string; displayOrder: number; status: "draft" | "published"; currentLogoUrl?: string | null };

export function ClientForm({ action, initialValues, submitLabel }: { action: (state: ClientFormState, formData: FormData) => Promise<ClientFormState>; initialValues: ClientValues; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, initialState);
  return (
    <form action={formAction} noValidate className="mt-8 max-w-3xl space-y-6">
      {initialValues.id ? <input type="hidden" name="id" value={initialValues.id} /> : null}
      <FormField id="client-name" label="Client name" required hint="Used by administrators and as the logo’s accessible description." error={state.errors?.name}><Input id="client-name" name="name" maxLength={200} defaultValue={initialValues.name} aria-invalid={Boolean(state.errors?.name)} /></FormField>
      <div className="rounded-xl border border-border bg-surface-subtle p-5">
        <FormField id="client-logo" label={initialValues.currentLogoUrl ? "Change client logo" : "Client logo"} hint="Required before publishing. JPEG, PNG, or WebP; maximum 5 MiB." error={state.errors?.logo}><Input id="client-logo" name="logo" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(state.errors?.logo)} /></FormField>
        {initialValues.currentLogoUrl ? <div className="mt-5 flex flex-wrap items-start gap-5"><div className="flex h-32 w-56 items-center justify-center rounded-lg border border-border bg-white p-4"><Image src={initialValues.currentLogoUrl} alt={`${initialValues.name || "Client"} current logo`} width={192} height={96} unoptimized className="max-h-24 w-auto object-contain" /></div><label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="removeLogo" type="checkbox" className="size-5 accent-brand-700" />Remove the current logo</label></div> : null}
      </div>
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="client-status" label="Publication state" required><Select id="client-status" name="status" defaultValue={initialValues.status}><option value="draft">Draft</option><option value="published">Published</option></Select></FormField>
        <FormField id="client-display-order" label="Display order" required hint="Lower numbers appear first." error={state.errors?.displayOrder}><Input id="client-display-order" name="displayOrder" type="number" min="0" step="1" defaultValue={initialValues.displayOrder} aria-invalid={Boolean(state.errors?.displayOrder)} /></FormField>
      </div>
      {state.error ? <FeedbackMessage tone="error" title="Save unavailable">{state.error}</FeedbackMessage> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
