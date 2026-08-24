"use client";

import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { FormField } from "@/app/_components/form-field";
import { Input } from "@/app/_components/form-controls";
import { signInAdministrator, type LoginFormState } from "@/app/(admin-auth)/admin/login/actions";

const initialLoginFormState: LoginFormState = {};

type LoginFormProps = {
  returnPath: string;
};

export function LoginForm({ returnPath }: LoginFormProps) {
  const [state, formAction, pending] = useActionState(signInAdministrator, initialLoginFormState);

  return (
    <form action={formAction} noValidate className="mt-8 space-y-6">
      <input type="hidden" name="next" value={returnPath} />
      <FormField id="admin-email" label="Email" required error={state.emailError}>
        <Input id="admin-email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(state.emailError)} aria-describedby={state.emailError ? "admin-email-error" : undefined} />
      </FormField>
      <FormField id="admin-password" label="Password" required error={state.passwordError}>
        <Input id="admin-password" name="password" type="password" autoComplete="current-password" aria-invalid={Boolean(state.passwordError)} aria-describedby={state.passwordError ? "admin-password-error" : undefined} />
      </FormField>
      {state.error ? (
        <FeedbackMessage tone="error" title="Sign-in unavailable">
          {state.error}
        </FeedbackMessage>
      ) : null}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
