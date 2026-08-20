"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Textarea } from "@/app/_components/form-controls";

type FormValues = {
  name: string;
  email: string;
  organisation: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) errors.name = "Enter your name so we know how to address you.";
  if (!values.email.trim()) {
    errors.email = "Enter an email address so we can demonstrate validation.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter an email address in a valid format.";
  }
  if (!values.message.trim()) errors.message = "Add a short message before previewing the submission.";

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface p-6 tablet:p-8" aria-describedby="contact-form-notice">
      <p id="contact-form-notice" className="rounded-md bg-brand-100 px-4 py-3 text-sm leading-relaxed text-brand-900">
        This is a front-end demonstration. It validates locally and does not send or store an enquiry.
      </p>
      <div className="mt-6 grid gap-6">
        <FormField id="contact-name" label="Name" required error={errors.name}>
          <Input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={(event) => updateValue("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
        </FormField>
        <FormField id="contact-email" label="Email" required error={errors.email}>
          <Input id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => updateValue("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
        </FormField>
        <FormField id="contact-organisation" label="Organisation" hint="Optional for this preview.">
          <Input id="contact-organisation" name="organisation" autoComplete="organization" value={values.organisation} onChange={(event) => updateValue("organisation", event.target.value)} aria-describedby="contact-organisation-hint" />
        </FormField>
        <FormField id="contact-message" label="How can we help?" required error={errors.message}>
          <Textarea id="contact-message" name="message" value={values.message} onChange={(event) => updateValue("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        </FormField>
      </div>
      {submitted ? (
        <div className="mt-6" aria-live="polite">
          <FeedbackMessage tone="success" title="Submission preview complete">
            Your information has not been sent or stored. Enquiry delivery will be enabled only after the relevant backend and privacy decisions are approved.
          </FeedbackMessage>
        </div>
      ) : null}
      {Object.keys(errors).length ? (
        <div className="mt-6" aria-live="assertive">
          <FeedbackMessage tone="error" title="Please review the highlighted fields.">
            This preview cannot continue until the required details are valid.
          </FeedbackMessage>
        </div>
      ) : null}
      <Button type="submit" className="mt-6">
        Preview enquiry submission
      </Button>
    </form>
  );
}
