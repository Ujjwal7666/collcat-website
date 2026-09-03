"use client";

import Image from "next/image";
import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Select, Textarea } from "@/app/_components/form-controls";
import type { CaseStudyFormState } from "@/app/(admin-protected)/admin/projects/actions";

const initialCaseStudyFormState: CaseStudyFormState = {};

type ServiceOption = { id: string; title: string; status: "draft" | "published" | "archived" };
type CaseStudyValues = { id?: string; title: string; slug: string; summary: string; story: string; challenge: string; approach: string; outcome: string; clientName: string; clientContext: string; projectYear: string; serviceId: string; status: "draft" | "published"; sortOrder: number; isFeatured: boolean; seoTitle: string; seoDescription: string; primaryImageAlt: string; currentImageUrl?: string | null };
type CaseStudyFormProps = { action: (state: CaseStudyFormState, formData: FormData) => Promise<CaseStudyFormState>; initialValues: CaseStudyValues; services: ServiceOption[]; submitLabel: string };

export function CaseStudyForm({ action, initialValues, services, submitLabel }: CaseStudyFormProps) {
  const [state, formAction, pending] = useActionState(action, initialCaseStudyFormState);

  return (
    <form action={formAction} noValidate className="mt-8 max-w-3xl space-y-6">
      {initialValues.id ? <input type="hidden" name="id" value={initialValues.id} /> : null}
      <div className="grid gap-6 tablet:grid-cols-2"><FormField id="case-title" label="Case Study title" required error={state.errors?.title}><Input id="case-title" name="title" defaultValue={initialValues.title} aria-invalid={Boolean(state.errors?.title)} /></FormField><FormField id="case-slug" label="URL slug" required hint="Lowercase words separated by hyphens." error={state.errors?.slug}><Input id="case-slug" name="slug" defaultValue={initialValues.slug} aria-invalid={Boolean(state.errors?.slug)} /></FormField></div>
      <FormField id="case-summary" label="Listing summary" required error={state.errors?.summary}><Textarea id="case-summary" name="summary" defaultValue={initialValues.summary} className="min-h-28" aria-invalid={Boolean(state.errors?.summary)} /></FormField>
      <fieldset className="rounded-xl border border-border bg-surface-subtle p-5">
        <legend className="px-2 font-serif text-2xl font-bold text-primary">Primary image</legend>
        <FormField id="case-primary-image" label={initialValues.currentImageUrl ? "Replace image" : "Upload image"} hint="Optional. JPEG, PNG, or WebP; maximum 5 MiB." error={state.errors?.primaryImage}>
          <Input id="case-primary-image" name="primaryImage" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(state.errors?.primaryImage)} />
        </FormField>
        <FormField id="case-primary-image-alt" label="Image alternative text" required={Boolean(initialValues.currentImageUrl)} hint="Required whenever an image is saved. Describe its useful visual content." error={state.errors?.primaryImageAlt}>
          <Input id="case-primary-image-alt" name="primaryImageAlt" defaultValue={initialValues.primaryImageAlt} aria-invalid={Boolean(state.errors?.primaryImageAlt)} />
        </FormField>
        {initialValues.currentImageUrl ? <div className="mt-5 flex flex-wrap items-start gap-5"><Image src={initialValues.currentImageUrl} alt={initialValues.primaryImageAlt} width={240} height={160} unoptimized className="h-40 w-60 rounded-lg object-cover" /><label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="removePrimaryImage" type="checkbox" className="size-5 accent-brand-700" />Remove the current image</label></div> : null}
      </fieldset>
      <FormField id="case-story" label="Main story" required error={state.errors?.story}><Textarea id="case-story" name="story" defaultValue={initialValues.story} aria-invalid={Boolean(state.errors?.story)} /></FormField>
      <div className="grid gap-6 tablet:grid-cols-2"><FormField id="case-service" label="Primary related Service" hint="Optional. A Case Study can reference one Service."><Select id="case-service" name="serviceId" defaultValue={initialValues.serviceId}><option value="">No related Service</option>{services.map((service) => <option key={service.id} value={service.id}>{service.title}{service.status !== "published" ? " (not published)" : ""}</option>)}</Select></FormField><FormField id="case-year" label="Project year" error={state.errors?.projectYear}><Input id="case-year" name="projectYear" type="number" min="1900" max="2100" step="1" defaultValue={initialValues.projectYear} aria-invalid={Boolean(state.errors?.projectYear)} /></FormField></div>
      <div className="grid gap-6 tablet:grid-cols-3"><FormField id="case-challenge" label="Challenge"><Textarea id="case-challenge" name="challenge" defaultValue={initialValues.challenge} className="min-h-28" /></FormField><FormField id="case-approach" label="Approach"><Textarea id="case-approach" name="approach" defaultValue={initialValues.approach} className="min-h-28" /></FormField><FormField id="case-outcome" label="Outcome"><Textarea id="case-outcome" name="outcome" defaultValue={initialValues.outcome} className="min-h-28" /></FormField></div>
      <div className="grid gap-6 tablet:grid-cols-2"><FormField id="case-client-name" label="Client name"><Input id="case-client-name" name="clientName" defaultValue={initialValues.clientName} /></FormField><FormField id="case-client-context" label="Client context"><Input id="case-client-context" name="clientContext" defaultValue={initialValues.clientContext} /></FormField></div>
      <div className="grid gap-6 tablet:grid-cols-2"><FormField id="case-status" label="Publication state" required><Select id="case-status" name="status" defaultValue={initialValues.status}><option value="draft">Draft</option><option value="published">Published</option></Select></FormField><FormField id="case-sort-order" label="Listing order" required hint="Lower numbers appear first." error={state.errors?.sortOrder}><Input id="case-sort-order" name="sortOrder" type="number" min="0" step="1" defaultValue={initialValues.sortOrder} aria-invalid={Boolean(state.errors?.sortOrder)} /></FormField></div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="isFeatured" type="checkbox" defaultChecked={initialValues.isFeatured} className="size-5 accent-brand-700" />Feature on Home when published</label>
      <details className="rounded-md border border-border bg-surface-subtle p-4"><summary className="cursor-pointer font-semibold text-primary">Optional search metadata</summary><div className="mt-5 space-y-6"><FormField id="case-seo-title" label="SEO title"><Input id="case-seo-title" name="seoTitle" defaultValue={initialValues.seoTitle} /></FormField><FormField id="case-seo-description" label="SEO description"><Textarea id="case-seo-description" name="seoDescription" defaultValue={initialValues.seoDescription} className="min-h-28" /></FormField></div></details>
      {state.error ? <FeedbackMessage tone="error" title="Save unavailable">{state.error}</FeedbackMessage> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
