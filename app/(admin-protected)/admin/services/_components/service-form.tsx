"use client";

import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Select, Textarea } from "@/app/_components/form-controls";
import type { ServiceFormState } from "@/app/(admin-protected)/admin/services/actions";

const initialServiceFormState: ServiceFormState = {};

type ServiceValues = {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  status: "draft" | "published";
  sortOrder: number;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
};

type ServiceFormProps = {
  action: (state: ServiceFormState, formData: FormData) => Promise<ServiceFormState>;
  initialValues: ServiceValues;
  submitLabel: string;
};

export function ServiceForm({ action, initialValues, submitLabel }: ServiceFormProps) {
  const [state, formAction, pending] = useActionState(action, initialServiceFormState);

  return (
    <form action={formAction} noValidate className="mt-8 max-w-3xl space-y-6">
      {initialValues.id ? <input type="hidden" name="id" value={initialValues.id} /> : null}
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="service-title" label="Service title" required error={state.errors?.title}>
          <Input id="service-title" name="title" defaultValue={initialValues.title} aria-invalid={Boolean(state.errors?.title)} />
        </FormField>
        <FormField id="service-slug" label="URL slug" required hint="Lowercase words separated by hyphens." error={state.errors?.slug}>
          <Input id="service-slug" name="slug" defaultValue={initialValues.slug} aria-invalid={Boolean(state.errors?.slug)} />
        </FormField>
      </div>
      <FormField id="service-summary" label="Listing summary" required error={state.errors?.summary}>
        <Textarea id="service-summary" name="summary" defaultValue={initialValues.summary} className="min-h-28" aria-invalid={Boolean(state.errors?.summary)} />
      </FormField>
      <FormField id="service-description" label="Main description" required error={state.errors?.description}>
        <Textarea id="service-description" name="description" defaultValue={initialValues.description} aria-invalid={Boolean(state.errors?.description)} />
      </FormField>
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="service-status" label="Publication state" required>
          <Select id="service-status" name="status" defaultValue={initialValues.status}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </Select>
        </FormField>
        <FormField id="service-sort-order" label="Listing order" required hint="Lower numbers appear first." error={state.errors?.sortOrder}>
          <Input id="service-sort-order" name="sortOrder" type="number" min="0" step="1" defaultValue={initialValues.sortOrder} aria-invalid={Boolean(state.errors?.sortOrder)} />
        </FormField>
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary">
        <input name="isFeatured" type="checkbox" defaultChecked={initialValues.isFeatured} className="size-5 accent-brand-700" />
        Feature on Home when published
      </label>
      <details className="rounded-md border border-border bg-surface-subtle p-4">
        <summary className="cursor-pointer font-semibold text-primary">Optional search metadata</summary>
        <div className="mt-5 space-y-6">
          <FormField id="service-seo-title" label="SEO title">
            <Input id="service-seo-title" name="seoTitle" defaultValue={initialValues.seoTitle} />
          </FormField>
          <FormField id="service-seo-description" label="SEO description">
            <Textarea id="service-seo-description" name="seoDescription" defaultValue={initialValues.seoDescription} className="min-h-28" />
          </FormField>
        </div>
      </details>
      {state.error ? <FeedbackMessage tone="error" title="Save unavailable">{state.error}</FeedbackMessage> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
