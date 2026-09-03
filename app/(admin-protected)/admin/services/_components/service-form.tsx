"use client";

import Image from "next/image";
import { useActionState, useState } from "react";

import type { ServiceEditorItem, ServiceFormState } from "@/app/(admin-protected)/admin/services/actions";
import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Select, Textarea } from "@/app/_components/form-controls";

const initialServiceFormState: ServiceFormState = {};

export type ServiceValues = {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  clientCommitment: string;
  qualityAssurance: string;
  status: "draft" | "published";
  sortOrder: number;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
  approachItems: ServiceEditorItem[];
  offeringItems: ServiceEditorItem[];
  primaryImageAlt: string;
  currentImageUrl?: string | null;
};

type ServiceFormProps = {
  action: (state: ServiceFormState, formData: FormData) => Promise<ServiceFormState>;
  initialValues: ServiceValues;
  submitLabel: string;
};

type RepeatableItemsEditorProps = {
  heading: string;
  addLabel: string;
  fieldName: "approachItems" | "offeringItems";
  items: ServiceEditorItem[];
  setItems: (items: ServiceEditorItem[]) => void;
  error?: string;
};

function RepeatableItemsEditor({ heading, addLabel, fieldName, items, setItems, error }: RepeatableItemsEditorProps) {
  function updateItem(index: number, changes: Partial<ServiceEditorItem>) {
    setItems(items.map((item, itemIndex) => itemIndex === index ? { ...item, ...changes } : item));
  }

  function moveItem(index: number, direction: -1 | 1) {
    const destination = index + direction;
    if (destination < 0 || destination >= items.length) return;
    const reordered = [...items];
    [reordered[index], reordered[destination]] = [reordered[destination], reordered[index]];
    setItems(reordered.map((item, itemIndex) => ({ ...item, displayOrder: itemIndex })));
  }

  return (
    <fieldset className="rounded-xl border border-border bg-surface-subtle p-4 tablet:p-6">
      <legend className="px-2 font-serif text-2xl font-bold text-primary">{heading}</legend>
      <input type="hidden" name={fieldName} value={JSON.stringify(items)} />
      <div className="mt-2 space-y-5">
        {items.map((item, index) => (
          <div key={item.id} className="rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-primary">Item {index + 1}</p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="secondary" disabled={index === 0} onClick={() => moveItem(index, -1)} aria-label={`Move ${heading} item ${index + 1} up`}>Move up</Button>
                <Button type="button" variant="secondary" disabled={index === items.length - 1} onClick={() => moveItem(index, 1)} aria-label={`Move ${heading} item ${index + 1} down`}>Move down</Button>
                <Button type="button" variant="secondary" onClick={() => setItems(items.filter((_, itemIndex) => itemIndex !== index))}>Remove</Button>
              </div>
            </div>
            <div className="mt-4 grid gap-4 tablet:grid-cols-[minmax(0,1fr)_9rem]">
              <FormField id={`${fieldName}-${item.id}-title`} label="Title" required>
                <Input id={`${fieldName}-${item.id}-title`} value={item.title} onChange={(event) => updateItem(index, { title: event.target.value })} />
              </FormField>
              <FormField id={`${fieldName}-${item.id}-order`} label="Display order" required hint="Lower first.">
                <Input id={`${fieldName}-${item.id}-order`} type="number" min="0" step="1" value={item.displayOrder} onChange={(event) => updateItem(index, { displayOrder: Number(event.target.value) })} />
              </FormField>
            </div>
            <FormField id={`${fieldName}-${item.id}-description`} label="Description" required>
              <Textarea id={`${fieldName}-${item.id}-description`} value={item.description} onChange={(event) => updateItem(index, { description: event.target.value })} className="min-h-28" />
            </FormField>
          </div>
        ))}
        {!items.length ? <p className="text-sm text-secondary">No items yet. Add as many as this Service needs.</p> : null}
        {error ? <p className="text-sm font-semibold text-status-error" role="alert">{error}</p> : null}
        <Button type="button" variant="secondary" onClick={() => setItems([...items, { id: crypto.randomUUID(), title: "", description: "", displayOrder: items.length }])}>{addLabel}</Button>
      </div>
    </fieldset>
  );
}

export function ServiceForm({ action, initialValues, submitLabel }: ServiceFormProps) {
  const [state, formAction, pending] = useActionState(action, initialServiceFormState);
  const [approachItems, setApproachItems] = useState(initialValues.approachItems);
  const [offeringItems, setOfferingItems] = useState(initialValues.offeringItems);

  return (
    <form action={formAction} noValidate className="mt-8 max-w-4xl space-y-6">
      {initialValues.id ? <input type="hidden" name="id" value={initialValues.id} /> : null}
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="service-title" label="Service title" required error={state.errors?.title}><Input id="service-title" name="title" defaultValue={initialValues.title} aria-invalid={Boolean(state.errors?.title)} /></FormField>
        <FormField id="service-slug" label="URL slug" required hint="Lowercase words separated by hyphens." error={state.errors?.slug}><Input id="service-slug" name="slug" defaultValue={initialValues.slug} aria-invalid={Boolean(state.errors?.slug)} /></FormField>
      </div>
      <FormField id="service-summary" label="Summary" required hint="Used on listings and at the top of the Service detail page." error={state.errors?.summary}><Textarea id="service-summary" name="summary" defaultValue={initialValues.summary} className="min-h-28" aria-invalid={Boolean(state.errors?.summary)} /></FormField>
      <fieldset className="rounded-xl border border-border bg-surface-subtle p-5">
        <legend className="px-2 font-serif text-2xl font-bold text-primary">Primary image</legend>
        <FormField id="service-primary-image" label={initialValues.currentImageUrl ? "Replace image" : "Upload image"} hint="Optional. JPEG, PNG, or WebP; maximum 5 MiB." error={state.errors?.primaryImage}>
          <Input id="service-primary-image" name="primaryImage" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(state.errors?.primaryImage)} />
        </FormField>
        <FormField id="service-primary-image-alt" label="Image alternative text" required={Boolean(initialValues.currentImageUrl)} hint="Required whenever an image is saved. Describe its useful visual content." error={state.errors?.primaryImageAlt}>
          <Input id="service-primary-image-alt" name="primaryImageAlt" defaultValue={initialValues.primaryImageAlt} aria-invalid={Boolean(state.errors?.primaryImageAlt)} />
        </FormField>
        {initialValues.currentImageUrl ? <div className="mt-5 flex flex-wrap items-start gap-5"><Image src={initialValues.currentImageUrl} alt={initialValues.primaryImageAlt} width={240} height={160} unoptimized className="h-40 w-60 rounded-lg object-cover" /><label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="removePrimaryImage" type="checkbox" className="size-5 accent-brand-700" />Remove the current image</label></div> : null}
      </fieldset>
      <RepeatableItemsEditor heading="Our Approach" addLabel="Add Approach" fieldName="approachItems" items={approachItems} setItems={setApproachItems} error={state.errors?.approachItems} />
      <RepeatableItemsEditor heading="Our Services" addLabel="Add Service offering" fieldName="offeringItems" items={offeringItems} setItems={setOfferingItems} error={state.errors?.offeringItems} />
      <FormField id="service-client-commitment" label="Client Commitment" hint="Optional. Leave empty to omit this section from the public page."><Textarea id="service-client-commitment" name="clientCommitment" defaultValue={initialValues.clientCommitment} /></FormField>
      <FormField id="service-quality-assurance" label="Quality Assurance" hint="Optional. Leave empty to omit this section from the public page."><Textarea id="service-quality-assurance" name="qualityAssurance" defaultValue={initialValues.qualityAssurance} /></FormField>
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="service-status" label="Publication state" required><Select id="service-status" name="status" defaultValue={initialValues.status}><option value="draft">Draft</option><option value="published">Published</option></Select></FormField>
        <FormField id="service-sort-order" label="Listing order" required hint="Lower numbers appear first." error={state.errors?.sortOrder}><Input id="service-sort-order" name="sortOrder" type="number" min="0" step="1" defaultValue={initialValues.sortOrder} aria-invalid={Boolean(state.errors?.sortOrder)} /></FormField>
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="isFeatured" type="checkbox" defaultChecked={initialValues.isFeatured} className="size-5 accent-brand-700" />Feature on Home when published</label>
      <details className="rounded-md border border-border bg-surface-subtle p-4"><summary className="cursor-pointer font-semibold text-primary">Optional search metadata</summary><div className="mt-5 space-y-6"><FormField id="service-seo-title" label="SEO title"><Input id="service-seo-title" name="seoTitle" defaultValue={initialValues.seoTitle} /></FormField><FormField id="service-seo-description" label="SEO description"><Textarea id="service-seo-description" name="seoDescription" defaultValue={initialValues.seoDescription} className="min-h-28" /></FormField></div></details>
      {state.error ? <FeedbackMessage tone="error" title="Save unavailable">{state.error}</FeedbackMessage> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
