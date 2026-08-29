"use server";

import type { Database } from "@/app/_lib/supabase/database.types";
import { createServiceRoleSupabaseClient } from "@/app/_lib/supabase/service-role";

export type ContactField = "firstName" | "lastName" | "email" | "title" | "company" | "businessPhone" | "questionsComments" | "country";

export type ContactFormState = {
  error?: string;
  errors?: Partial<Record<ContactField, string>>;
  submitted?: boolean;
};

function text(formData: FormData, name: ContactField) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(formData: FormData, name: ContactField) {
  return text(formData, name) || null;
}

export async function submitContactEnquiry(_previousState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const firstName = text(formData, "firstName");
  const lastName = text(formData, "lastName");
  const email = text(formData, "email");
  const title = text(formData, "title");
  const company = text(formData, "company");
  const businessPhone = optionalText(formData, "businessPhone");
  const questionsComments = optionalText(formData, "questionsComments");
  const country = optionalText(formData, "country");
  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (!firstName) errors.firstName = "Enter your first name.";
  else if (firstName.length > 100) errors.firstName = "Use 100 characters or fewer for your first name.";
  if (!lastName) errors.lastName = "Enter your last name.";
  else if (lastName.length > 100) errors.lastName = "Use 100 characters or fewer for your last name.";
  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter an email address in a valid format.";
  if (!title) errors.title = "Enter your title.";
  else if (title.length > 150) errors.title = "Use 150 characters or fewer for your title.";
  if (!company) errors.company = "Enter your company.";
  else if (company.length > 200) errors.company = "Use 200 characters or fewer for your company.";
  if (businessPhone && (!/^[+0-9().\-\s]{3,30}$/.test(businessPhone))) errors.businessPhone = "Enter a valid business phone number.";
  if (questionsComments && questionsComments.length > 5000) errors.questionsComments = "Use 5,000 characters or fewer for Questions/Comments.";
  if (country && country.length > 100) errors.country = "Use 100 characters or fewer for the country.";

  if (Object.keys(errors).length) return { errors };

  const enquiry: Database["public"]["Tables"]["enquiries"]["Insert"] = {
    business_phone: businessPhone,
    company,
    country,
    email,
    first_name: firstName,
    last_name: lastName,
    questions_comments: questionsComments,
    title,
  };

  const { error } = await createServiceRoleSupabaseClient().from("enquiries").insert(enquiry);
  if (error) return { error: "Your enquiry could not be submitted right now. Please try again." };

  return { submitted: true };
}
