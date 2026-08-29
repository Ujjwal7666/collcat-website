"use client";

import { useActionState, useState, type FormEvent } from "react";

import { submitContactEnquiry, type ContactField, type ContactFormState } from "@/app/(public)/contact/actions";
import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input, Textarea } from "@/app/_components/form-controls";

type FormValues = Record<ContactField, string>;
type FormErrors = Partial<Record<ContactField, string>>;

const initialValues: FormValues = { firstName: "", lastName: "", email: "", title: "", company: "", businessPhone: "", questionsComments: "", country: "" };
const initialState: ContactFormState = {};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address in a valid format.";
  if (!values.title.trim()) errors.title = "Enter your title.";
  if (!values.company.trim()) errors.company = "Enter your company.";
  if (values.businessPhone.trim() && !/^[+0-9().\-\s]{3,30}$/.test(values.businessPhone.trim())) errors.businessPhone = "Enter a valid business phone number.";
  if (values.questionsComments.trim().length > 5000) errors.questionsComments = "Use 5,000 characters or fewer for Questions/Comments.";
  return errors;
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactEnquiry, initialState);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [clientErrors, setClientErrors] = useState<FormErrors>({});

  function updateValue(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setClientErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const errors = validate(values);
    if (Object.keys(errors).length) {
      event.preventDefault();
      setClientErrors(errors);
    }
  }

  const errorFor = (field: ContactField) => clientErrors[field] ?? state.errors?.[field];

  return (
    <form action={formAction} noValidate onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface p-6 tablet:p-8">
      <div className="grid gap-6 tablet:grid-cols-2">
        <FormField id="contact-first-name" label="First Name" required error={errorFor("firstName")}><Input id="contact-first-name" name="firstName" autoComplete="given-name" maxLength={100} value={values.firstName} onChange={(event) => updateValue("firstName", event.target.value)} aria-invalid={Boolean(errorFor("firstName"))} /></FormField>
        <FormField id="contact-last-name" label="Last Name" required error={errorFor("lastName")}><Input id="contact-last-name" name="lastName" autoComplete="family-name" maxLength={100} value={values.lastName} onChange={(event) => updateValue("lastName", event.target.value)} aria-invalid={Boolean(errorFor("lastName"))} /></FormField>
        <FormField id="contact-email" label="Email Address" required error={errorFor("email")}><Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={(event) => updateValue("email", event.target.value)} aria-invalid={Boolean(errorFor("email"))} /></FormField>
        <FormField id="contact-title" label="Title" required error={errorFor("title")}><Input id="contact-title" name="title" autoComplete="organization-title" maxLength={150} value={values.title} onChange={(event) => updateValue("title", event.target.value)} aria-invalid={Boolean(errorFor("title"))} /></FormField>
        <FormField id="contact-company" label="Company" required error={errorFor("company")}><Input id="contact-company" name="company" autoComplete="organization" maxLength={200} value={values.company} onChange={(event) => updateValue("company", event.target.value)} aria-invalid={Boolean(errorFor("company"))} /></FormField>
        <FormField id="contact-business-phone" label="Business Phone" hint="Optional." error={errorFor("businessPhone")}><Input id="contact-business-phone" name="businessPhone" type="tel" autoComplete="tel" maxLength={30} value={values.businessPhone} onChange={(event) => updateValue("businessPhone", event.target.value)} aria-invalid={Boolean(errorFor("businessPhone"))} /></FormField>
        <FormField id="contact-country" label="Country" hint="Optional." error={errorFor("country")}><Input id="contact-country" name="country" autoComplete="country-name" maxLength={100} value={values.country} onChange={(event) => updateValue("country", event.target.value)} aria-invalid={Boolean(errorFor("country"))} /></FormField>
        <FormField id="contact-questions-comments" label="Questions/Comments" hint="Optional." error={errorFor("questionsComments")} className="tablet:col-span-2"><Textarea id="contact-questions-comments" name="questionsComments" maxLength={5000} value={values.questionsComments} onChange={(event) => updateValue("questionsComments", event.target.value)} aria-invalid={Boolean(errorFor("questionsComments"))} /></FormField>
      </div>
      {state.submitted ? <div className="mt-6" aria-live="polite"><FeedbackMessage tone="success" title="Thank you">Your enquiry has been submitted to Collcat.</FeedbackMessage></div> : null}
      {state.error ? <div className="mt-6" aria-live="assertive"><FeedbackMessage tone="error" title="Submission unavailable">{state.error}</FeedbackMessage></div> : null}
      {Object.keys(clientErrors).length || Object.keys(state.errors ?? {}).length ? <div className="mt-6" aria-live="assertive"><FeedbackMessage tone="error" title="Please review the highlighted fields.">Correct the required information and submit the form again.</FeedbackMessage></div> : null}
      <Button type="submit" className="mt-6" disabled={pending}>{pending ? "Submitting…" : "Submit enquiry"}</Button>
    </form>
  );
}
