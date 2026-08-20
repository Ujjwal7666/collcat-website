"use server";

import { redirect } from "next/navigation";

import { safeAdminReturnPath } from "@/app/_lib/supabase/admin";
import { createServerSupabaseClient } from "@/app/_lib/supabase/server";

export type LoginFormState = {
  error?: string;
  emailError?: string;
  passwordError?: string;
};

export const initialLoginFormState: LoginFormState = {};

function formValue(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function signInAdministrator(_previousState: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const email = formValue(formData, "email");
  const password = formValue(formData, "password");
  const returnPath = safeAdminReturnPath(formValue(formData, "next"));

  if (!email) return { emailError: "Enter your email address." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { emailError: "Enter an email address in a valid format." };
  if (!password) return { passwordError: "Enter your password." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "We could not sign you in with those details." };
  }

  redirect(returnPath);
}
