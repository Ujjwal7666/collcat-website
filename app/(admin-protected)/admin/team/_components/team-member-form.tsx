"use client";

import Image from "next/image";
import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Select, Textarea } from "@/app/_components/form-controls";
import type { TeamMemberFormState } from "@/app/(admin-protected)/admin/team/actions";

const initialTeamMemberFormState: TeamMemberFormState = {};

type TeamMemberValues = {
  id?: string;
  name: string;
  title: string;
  bio: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  displayOrder: number;
  status: "draft" | "published";
  currentImageUrl?: string | null;
};

type TeamMemberFormProps = {
  action: (state: TeamMemberFormState, formData: FormData) => Promise<TeamMemberFormState>;
  initialValues: TeamMemberValues;
  submitLabel: string;
};

export function TeamMemberForm({ action, initialValues, submitLabel }: TeamMemberFormProps) {
  const [state, formAction, pending] = useActionState(action, initialTeamMemberFormState);

  return (
    <form action={formAction} noValidate className="mt-8 max-w-3xl space-y-6">
      {initialValues.id ? <input type="hidden" name="id" value={initialValues.id} /> : null}
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="team-name" label="Full name" required error={state.errors?.name}>
          <Input id="team-name" name="name" defaultValue={initialValues.name} aria-invalid={Boolean(state.errors?.name)} />
        </FormField>
        <FormField id="team-title" label="Position / title" required error={state.errors?.title}>
          <Input id="team-title" name="title" defaultValue={initialValues.title} aria-invalid={Boolean(state.errors?.title)} />
        </FormField>
      </div>
      <FormField id="team-bio" label="Short biography" hint="Optional. Keep this concise for the profile card.">
        <Textarea id="team-bio" name="bio" defaultValue={initialValues.bio} className="min-h-32" />
      </FormField>
      <div className="rounded-xl border border-border bg-surface-subtle p-5">
        <FormField id="team-image" label={initialValues.currentImageUrl ? "Change profile photo" : "Profile photo"} hint="Optional. JPEG, PNG, or WebP; maximum 5 MiB." error={state.errors?.image}>
          <Input id="team-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" aria-invalid={Boolean(state.errors?.image)} />
        </FormField>
        {initialValues.currentImageUrl ? (
          <div className="mt-5 flex flex-wrap items-start gap-5">
            <Image src={initialValues.currentImageUrl} alt={`${initialValues.name || "Team member"} current profile`} width={160} height={200} unoptimized className="h-40 w-32 rounded-lg object-cover" />
            <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-primary">
              <input name="removeImage" type="checkbox" className="size-5 accent-brand-700" />
              Remove the current profile photo
            </label>
          </div>
        ) : null}
      </div>
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="team-linkedin" label="LinkedIn URL" hint="Optional." error={state.errors?.linkedinUrl}>
          <Input id="team-linkedin" name="linkedinUrl" type="url" placeholder="https://www.linkedin.com/in/..." defaultValue={initialValues.linkedinUrl} aria-invalid={Boolean(state.errors?.linkedinUrl)} />
        </FormField>
        <FormField id="team-email" label="Email" hint="Optional." error={state.errors?.email}>
          <Input id="team-email" name="email" type="email" defaultValue={initialValues.email} aria-invalid={Boolean(state.errors?.email)} />
        </FormField>
      </div>
      <FormField id="team-phone" label="Phone / contact number" hint="Optional." error={state.errors?.phone}>
        <Input id="team-phone" name="phone" type="tel" defaultValue={initialValues.phone} aria-invalid={Boolean(state.errors?.phone)} />
      </FormField>
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="team-status" label="Publication state" required>
          <Select id="team-status" name="status" defaultValue={initialValues.status}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </Select>
        </FormField>
        <FormField id="team-display-order" label="Display order" required hint="Lower numbers appear first." error={state.errors?.displayOrder}>
          <Input id="team-display-order" name="displayOrder" type="number" min="0" step="1" defaultValue={initialValues.displayOrder} aria-invalid={Boolean(state.errors?.displayOrder)} />
        </FormField>
      </div>
      {state.error ? <FeedbackMessage tone="error" title="Save unavailable">{state.error}</FeedbackMessage> : null}
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
    </form>
  );
}
